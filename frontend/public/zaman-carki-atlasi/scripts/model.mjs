import { books, places } from './catalog.mjs';
import { excludedCharacterIds } from './character-selection.mjs';

export const bookAt = number => books.find(book => book.number === number);
export const chapterAt = (book, number) => book?.chapters.find(chapter => chapter.number === number);

export async function atlasAt(book, chapter) {
  const readingOrder = book.prequel ? [book] : books.filter(entry => !entry.prequel && entry.number <= book.number);
  const requested = readingOrder.flatMap(entry =>
    entry.chapters
      .filter(record => entry !== book || record.number <= chapter.number)
      .flatMap(record => Array.from({ length: record.scenes }, (_, index) => ({
        book: entry.number, directory: entry.directory, chapter: record.number, scene: index + 1,
      }))),
  );
  const data = await Promise.all(requested.map(async point => {
    const url = './data/' + point.directory + 'chapter-' + point.chapter + '/scene-' + point.scene + '.mjs';
    return { point, entry: (await import(url)).default };
  }));
  const profiles = new Map(book.prequel ? [] : [['artur', {
    id: 'artur', name: 'Artur Şahinkanadı', aliases: ['Artur Hawkwing'],
    kind: 'history', bio: 'Batı Toprakları’nın geçmişinde yaşamış bir hükümdar.',
  }]]);
  const latest = new Map();
  const latestMapped = new Map();
  const current = new Map();
  const mentions = new Set();
  const redirects = new Map();

  for (const { point, entry } of data) {
    const isCurrent = point.book === book.number && point.chapter === chapter.number;
    for (const [id, fact] of Object.entries(entry.facts)) {
      if (excludedCharacterIds.has(id)) continue;
      profiles.set(id, { id, first: point, ...profiles.get(id), ...fact });
    }
    for (const [alias, id] of Object.entries(entry.redirects ?? {})) {
      if (excludedCharacterIds.has(id)) continue;
      redirects.set(alias, id);
      profiles.delete(alias);
      for (const observations of [latest, latestMapped, current]) {
        const previous = observations.get(alias);
        const existing = observations.get(id);
        if (previous && (!existing || comparePoints(previous.point, existing.point) > 0)) {
          observations.set(id, { ...previous, id });
        }
        observations.delete(alias);
      }
    }
    for (const [id, place, status = 'confirmed', note, { retainReport = false } = {}] of entry.locations) {
      if (excludedCharacterIds.has(id)) continue;
      const location = { id, place, status, note, point };
      if (isCurrent) current.set(id, location);
      const carriesForward = status !== 'reported' || retainReport;
      if (!isCurrent && carriesForward) latest.set(id, location);
      if (carriesForward && places[place].anchor) latestMapped.set(id, location);
    }
    if (isCurrent) {
      for (const id of entry.mentions) {
        if (!excludedCharacterIds.has(id)) mentions.add(id);
      }
    }
  }

  return { profiles, latest, latestMapped, current, mentions, redirects };
}

function comparePoints(left, right) {
  return left.book - right.book || left.chapter - right.chapter || left.scene - right.scene;
}

export function arrivalFor(atlas, id) {
  const direct = atlas.current.get(id);
  if (direct) return direct;
  return lastObservation(atlas.latest.get(id));
}

function lastObservation(location) {
  if (!location) return null;
  const note = location.status === 'reported' ? location.note : undefined;
  return { ...location, status: 'last', previousStatus: location.status, note };
}

export function markerEntries(atlas, selected) {
  return [...selected.keys()].flatMap(id => {
    if (!atlas.profiles.has(id)) return [];
    const arrival = arrivalFor(atlas, id);
    const location = arrival && places[arrival.place].anchor
      ? arrival
      : lastObservation(atlas.latestMapped.get(id));
    const place = location && places[location.place];
    return place?.anchor ? [{
      ...location,
      anchor: place.anchor,
      placeName: place.name,
      name: atlas.profiles.get(id).name,
      color: selected.get(id),
    }] : [];
  });
}

const fold = value => value
  .toLocaleLowerCase('tr')
  .normalize('NFD')
  .replace(/\p{M}/gu, '')
  .replaceAll('ı', 'i')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

function editDistance(left, right) {
  if (Math.abs(left.length - right.length) > 1) return 2;
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (const [index, char] of Array.from(left).entries()) {
    const row = [index + 1];
    for (const [column, other] of Array.from(right).entries()) {
      row.push(Math.min(row[column] + 1, previous[column + 1] + 1, previous[column] + Number(char !== other)));
    }
    previous = row;
  }
  return previous[right.length];
}

function rank(query, label) {
  if (label === query) return 0;
  if (label.startsWith(query)) return 1;
  const tokens = label.split(' ');
  if (tokens.some(token => token.startsWith(query))) return 2;
  if (query.split(' ').every(word => tokens.some(token => token.startsWith(word)))) return 3;
  if (label.replaceAll(' ', '').includes(query.replaceAll(' ', ''))) return 4;
  if (query.length >= 5 && query.length <= 30 && tokens.some(token => editDistance(token, query) <= 1)) return 5;
  return Infinity;
}

export function suggestions(profiles, input, limit = 7) {
  const query = fold(input);
  if (!query) return [];
  return Array.from(profiles.values(), profile => ({
    profile,
    score: Math.min(...[profile.name, ...(profile.aliases ?? [])].map(label => rank(query, fold(label)))),
  }))
    .filter(entry => Number.isFinite(entry.score))
    .sort((left, right) => left.score - right.score || left.profile.name.localeCompare(right.profile.name, 'tr'))
    .slice(0, limit)
    .map(entry => entry.profile);
}
