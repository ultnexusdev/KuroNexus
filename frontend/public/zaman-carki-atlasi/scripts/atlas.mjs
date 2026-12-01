import { books, places } from './catalog.mjs';
import { arrivalFor, atlasAt, bookAt, chapterAt, markerEntries, suggestions } from './model.mjs';
import { AtlasMap } from './map.mjs';
import { portraitAt } from './portraits.mjs';

export function mountAtlas(root, signal) {
  const embedded = root !== document;
  const byId = id => root.getElementById(id);
  const on = (target, event, handler) => target.addEventListener(event, handler, { signal });
  let indexExpanded = false;

  const storageKey = 'zaman-carki-atlasi.chapter.v2';
  const bookPicker = byId('book-picker');
  const chapterPicker = byId('chapter-picker');
  const search = byId('character-search');
  const listbox = byId('suggestions');
  const content = byId('character-content');
  const portraitDialog = byId('portrait-dialog');
  const selectedList = byId('selected-characters');
  const mapCard = byId('map-card');
  const expandButton = byId('map-expand');
  const fullscreenPeople = byId('fullscreen-people');
  const fitButton = byId('map-fit');

  const colors = ['#216aab', '#9556ae', '#ad5a33', '#227c76', '#a74773', '#846222', '#6b5aaf', '#597530', '#b14f35', '#257a9c'];
  const characterColors = new Map([['rand', '#c74649'], ['egwene', '#27814d']]);
  const labels = {
    confirmed: 'Bu bölümde görüldü',
    approximate: 'Yaklaşık konum',
    reported: 'Bu bölümde aktarıldı',
    last: 'Son bilinen konum',
  };

  function loadPreferences(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? {};
    } catch {
      return {};
    }
  }

  const saved = loadPreferences(storageKey);
  const legacy = loadPreferences('zaman-carki-atlasi.reading.v1');
  const legacyChapter = typeof legacy.view === 'string' ? Number(legacy.view.split(':')[0]) : 1;
  let book = bookAt(saved.book) ?? books[0];
  let chapter = chapterAt(book, saved.chapter ?? legacyChapter) ?? book.chapters[0];
  const selected = new Map();
  let activeId = null;
  let atlas = null;
  let pins = [];
  let chapterPins = [];
  const fullscreenSelection = byId('fullscreen-selection');
  let revision = 0;
  let recommendations = [];
  let activeSuggestion = -1;

  function rememberChapter() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ book: book.number, chapter: chapter.number }));
    } catch {
      // Browsing the atlas also works without persistent browser storage.
    }
  }

  function element(tag, className, text) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text != null) result.textContent = text;
    return result;
  }

  function action(text, name, id, className) {
    const button = element('button', className, text);
    button.type = 'button';
    button.dataset.action = name;
    if (id) button.dataset.id = id;
    return button;
  }

  function chapterNumberLabel(entry) {
    if (entry.epilogue) return 'Sonsöz';
    return entry.number === 0 ? 'Önsöz' : entry.number + '. Bölüm';
  }

  function chapterHeading(entry) {
    const label = chapterNumberLabel(entry);
    return entry.title === label ? label : label + ' · ' + entry.title;
  }

  function chapterLabel(entry) {
    return chapterHeading(entry) + ' / ' + entry.original;
  }

  function chapterRangeLabel(last) {
    return last === 1 ? '1. Bölüm' : '1–' + last + '. Bölümler';
  }

  function refreshControls() {
    bookPicker.value = book.number;
    chapterPicker.replaceChildren(...book.chapters.map(entry => new Option(chapterLabel(entry), entry.number)));
    chapterPicker.value = chapter.number;
    byId('book-title').textContent = book.title;
    const hasPrologue = book.chapters[0].number === 0;
    const hasEpilogue = book.chapters.at(-1).epilogue;
    const lastNumberedChapter = book.chapters.findLast(entry => entry.number > 0 && !entry.epilogue);
    const coverage = [
      hasPrologue ? 'Önsöz' : null,
      lastNumberedChapter ? chapterRangeLabel(lastNumberedChapter.number) : null,
      hasEpilogue ? 'Sonsöz' : null,
    ].filter(Boolean);
    const coverageLabel = coverage.length === 1 ? coverage[0] : coverage.slice(0, -1).join(', ') + ' ve ' + coverage.at(-1);
    byId('book-coverage').textContent = book.title + ' · ' + coverageLabel;
    byId('map-caption').textContent = chapterHeading(chapter);
    if (!embedded) document.title = 'Zaman Çarkı Atlası · ' + book.title;
  }

  function chooseColor(id) {
    if (characterColors.has(id)) return characterColors.get(id);
    const used = new Set(selected.values());
    const start = Array.from(id).reduce((hash, character) => hash + character.charCodeAt(0), 0) % colors.length;
    for (let index = 0; index < colors.length; index += 1) {
      const color = colors[(start + index) % colors.length];
      if (!used.has(color)) return color;
    }
    return colors[start];
  }

  function initials(profile) {
    return profile.name[0];
  }

  function avatar(profile) {
    const color = selected.get(profile.id);
    const token = element('span', 'avatar', initials(profile));
    token.setAttribute('aria-hidden', 'true');
    if (color) {
      token.classList.add('chosen');
      token.style.setProperty('--pin-color', color);
    }
    return token;
  }

  function reference(point) {
    return (point.book === book.number ? '' : point.book + '. Kitap · ') + chapterNumberLabel(chapterAt(bookAt(point.book), point.chapter));
  }

  function labelFor(profile) {
    if (profile.kind === 'history') return 'Tarih ve Efsaneler';
    const location = arrivalFor(atlas, profile.id);
    if (location && location.status !== 'last') return labels[location.status];
    if (profile.kind === 'lore') return 'Anlatı / inanış';
    if (profile.kind === 'past') return 'Geçmişten anılıyor';
    if (location) return labels.last;
    return atlas.mentions.has(profile.id) ? 'Adı geçiyor' : 'Konumu bilinmiyor';
  }

  function row(profile) {
    const item = element('li', 'person-row');
    const isSelected = selected.has(profile.id);
    const pick = action('', 'toggle', profile.id, 'person-row-button');
    const copy = element('span', 'person-copy');
    copy.append(element('strong', '', profile.name), element('small', '', labelFor(profile)));
    const check = element('span', 'row-select', profile.kind === 'history' ? '▤' : isSelected ? '✓' : '+');
    check.setAttribute('aria-hidden', 'true');
    pick.append(avatar(profile), copy, check);
    if (profile.kind !== 'history') pick.setAttribute('aria-pressed', String(isSelected));
    item.append(pick);
    return item;
  }

  function detail(profile) {
    const box = element('article', 'person-detail');
    const header = element('div', 'detail-heading');
    header.append(avatar(profile), element('h3', '', profile.name));
    const close = action('×', 'close', null, 'icon-button');
    close.setAttribute('aria-label', 'Karakter kartını kapat');
    header.append(close);
    box.append(header);
    const artwork = portraitAt(book.number, chapter.number, profile.id);
    if (artwork) {
      const portrait = element('img', 'character-portrait');
      portrait.src = artwork.href;
      portrait.alt = profile.name + ' · Tam boy yağlıboya illüstrasyon';
      const frame = action('', 'portrait', profile.id, 'portrait-frame');
      frame.setAttribute('aria-label', profile.name + ' portresini büyüt');
      frame.append(portrait, element('span', 'portrait-enlarge', 'Portreyi büyüt'));
      box.classList.add('illustrated');
      box.append(frame);
    }
    if (profile.kind === 'history') box.append(element('p', 'history-label', '▤  Tarih ve Efsaneler'));
    box.append(element('p', 'bio', profile.bio));
    const location = arrivalFor(atlas, profile.id);
    if (location) {
      const place = places[location.place];
      const field = element('div', 'location-block');
      field.append(element('strong', '', place.name), element('p', '', labels[location.status] + ' · ' + reference(location.point)));
      if (location.note) field.append(element('p', '', location.note));
      const pin = pins.find(entry => entry.id === profile.id);
      if (!place.anchor) {
        const mapLocation = pin
          ? labels.last + ' · ' + pin.placeName + ' · ' + reference(pin.point)
          : 'Bu konum haritada işaretlenemiyor.';
        field.append(element('p', '', mapLocation));
      }
      if (pin) field.append(action('Haritada odakla', 'focus', profile.id, 'small-button'));
      box.append(field);
    } else if (profile.kind !== 'lore' && profile.kind !== 'past' && profile.kind !== 'history') {
      box.append(element('p', 'first-seen', 'Bu bölüm için konum bilinmiyor.'));
    }
    if (profile.first) box.append(element('p', 'first-seen', 'İlk kayıt · ' + reference(profile.first)));
    return box;
  }

  function renderSelected() {
    const chips = [];
    for (const [id, color] of selected) {
      const profile = atlas.profiles.get(id);
      if (!profile) continue;
      const chip = element('span', 'selection-chip');
      chip.style.setProperty('--pin-color', color);
      const open = action(profile.name, 'detail', id, 'chip-name');
      const swatch = element('i', 'chip-color');
      swatch.setAttribute('aria-hidden', 'true');
      open.prepend(swatch);
      if (profile.kind === 'history') continue;
      const remove = action('×', 'toggle', id, 'chip-remove');
      remove.setAttribute('aria-label', profile.name + ' pinini kaldır');
      chip.append(open, remove);
      chips.push(chip);
    }
    selectedList.replaceChildren(...chips);
    selectedList.hidden = chips.length === 0;
  }

  function render(previousPins) {
    if (!atlas) return;
    if (!atlas.profiles.has(activeId)) activeId = null;
    pins = markerEntries(atlas, selected);
    const oldAnchors = new Map((previousPins ?? []).map(pin => [pin.id, pin.anchor]));
    const moved = new Set(pins.filter(pin => pin.status !== 'last' && oldAnchors.has(pin.id)
      && oldAnchors.get(pin.id) !== pin.anchor).map(pin => pin.id));
    map.setMarkers(pins, activeId, moved);
    chapterPins = pins;
    const names = pins.map(pin => {
      const name = element('span', 'fullscreen-name', pin.name);
      name.style.setProperty('--pin-color', pin.color);
      return name;
    });
    fullscreenSelection.replaceChildren(...names);
    fullscreenSelection.hidden = names.length === 0;
    fitButton.hidden = pins.length === 0;
    const readingLimit = chapter.number === 0 || chapter.epilogue
      ? chapterNumberLabel(chapter) + ' sonuna kadar'
      : chapter.number + '. bölüme kadar';
    byId('character-count').textContent = readingLimit + ' · ' + atlas.profiles.size + ' kayıt';
    renderSelected();
    const list = element('ul', 'person-list');
    const profiles = [...atlas.profiles.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr'));
    const visibleCount = embedded ? 8 : profiles.length;
    list.append(...profiles.slice(0, visibleCount).map(row));
    content.replaceChildren(...(activeId ? [detail(atlas.profiles.get(activeId)), list] : [list]));
    if (profiles.length > visibleCount) {
      const more = element('details', 'more-characters');
      more.open = indexExpanded;
      more.addEventListener('toggle', () => { indexExpanded = more.open; });
      const remaining = element('ul', 'person-list');
      remaining.append(...profiles.slice(visibleCount).map(row));
      more.append(element('summary', '', 'Diğer karakterler (' + (profiles.length - visibleCount) + ')'), remaining);
      content.append(more);
    }
  }

  async function loadChapter() {
    const operation = ++revision;
    indexExpanded = false;
    const previousPins = chapterPins;
    rememberChapter();
    refreshControls();
    search.value = '';
    closeSuggestions();
    atlas = null;
    pins = [];
    selectedList.hidden = true;
    fullscreenPeople.hidden = true;
    fullscreenSelection.hidden = true;
    fitButton.hidden = true;
    map.setMarkers([], null);
    byId('character-count').textContent = '';
    content.setAttribute('aria-busy', 'true');
    content.replaceChildren(element('p', 'loading', 'Bölüm yükleniyor…'));
    try {
      const result = await atlasAt(book, chapter);
      if (signal?.aborted || operation !== revision) return;
      for (const [alias, id] of result.redirects) {
        if (selected.has(alias)) {
          if (!selected.has(id)) selected.set(id, selected.get(alias));
          selected.delete(alias);
        }
        if (activeId === alias) activeId = id;
      }
      atlas = result;
      content.setAttribute('aria-busy', 'false');
      render(previousPins);
      content.scrollTop = 0;
    } catch (error) {
      if (signal?.aborted || operation !== revision) return;
      content.setAttribute('aria-busy', 'false');
      content.replaceChildren(element('p', 'loading', 'Bölüm yüklenemedi.'), action('Tekrar dene', 'retry', null, 'small-button'));
      console.error(error);
    }
  }

  function toggleCharacter(id) {
    if (!atlas?.profiles.has(id)) return;
    if (atlas.profiles.get(id).kind === 'history') {
      openCharacter(id);
      return;
    }
    if (selected.has(id)) {
      selected.delete(id);
      if (activeId === id) activeId = null;
    } else {
      selected.set(id, chooseColor(id));
      activeId = id;
    }
    render();
    if (activeId === id) content.scrollTop = 0;
  }

  function openCharacter(id) {
    if (!atlas?.profiles.has(id)) return;
    activeId = id;
    render();
    content.scrollTop = 0;
  }

  function closeSuggestions() {
    listbox.hidden = true;
    search.setAttribute('aria-expanded', 'false');
    search.removeAttribute('aria-activedescendant');
    activeSuggestion = -1;
  }

  function renderSuggestions() {
    const query = search.value.trim();
    if (!query || !atlas) {
      closeSuggestions();
      return;
    }
    recommendations = suggestions(atlas.profiles, query);
    activeSuggestion = -1;
    listbox.replaceChildren();
    listbox.classList.toggle('no-matches', recommendations.length === 0);
    if (!recommendations.length) {
      const empty = element('p', 'no-suggestions', 'Bu bölüme kadar eşleşme yok.');
      empty.setAttribute('role', 'presentation');
      listbox.append(empty);
    }
    for (const [index, profile] of recommendations.entries()) {
      const option = element('div', 'suggestion');
      option.id = 'suggestion-' + index;
      option.dataset.index = index;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', 'false');
      option.append(avatar(profile), element('span', '', profile.name));
      listbox.append(option);
    }
    listbox.hidden = false;
    search.setAttribute('aria-expanded', 'true');
    search.removeAttribute('aria-activedescendant');
  }

  function chooseSuggestion(index) {
    const suggestion = recommendations[index];
    if (!suggestion) return;
    search.value = '';
    closeSuggestions();
    if (selected.has(suggestion.id)) openCharacter(suggestion.id);
    else toggleCharacter(suggestion.id);
  }

  search.addEventListener('input', renderSuggestions);
  search.addEventListener('focus', renderSuggestions);
  search.addEventListener('blur', closeSuggestions);
  search.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!listbox.hidden) event.stopPropagation();
      closeSuggestions();
      return;
    }
    if (event.key === 'Enter' && !listbox.hidden && recommendations.length) {
      event.preventDefault();
      chooseSuggestion(Math.max(0, activeSuggestion));
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    if (listbox.hidden) renderSuggestions();
    if (!recommendations.length || listbox.hidden) return;
    event.preventDefault();
    const step = event.key === 'ArrowDown' ? 1 : -1;
    activeSuggestion = activeSuggestion < 0 && step < 0
      ? recommendations.length - 1
      : (activeSuggestion + step + recommendations.length) % recommendations.length;
    for (const entry of listbox.querySelectorAll('[role="option"]')) {
      entry.setAttribute('aria-selected', String(Number(entry.dataset.index) === activeSuggestion));
    }
    search.setAttribute('aria-activedescendant', 'suggestion-' + activeSuggestion);
  });
  listbox.addEventListener('pointerdown', event => event.preventDefault());
  listbox.addEventListener('click', event => {
    const option = event.target.closest('[data-index]');
    if (option) chooseSuggestion(Number(option.dataset.index));
  });

  function handleAction(event) {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const { action: command, id } = button.dataset;
    if (command === 'retry') {
      loadChapter();
    } else if (command === 'toggle') {
      toggleCharacter(id);
      if (event.detail === 0) {
        const next = activeId === id ? content.querySelector('[data-action="close"]')
          : Array.from(content.querySelectorAll('[data-action="toggle"]')).find(item => item.dataset.id === id);
        next?.focus({ preventScroll: true });
      }
    } else if (command === 'close') {
      activeId = null;
      render();
      search.focus({ preventScroll: true });
    } else if (command === 'detail') {
      openCharacter(id);
      content.querySelector('[data-action="close"]')?.focus({ preventScroll: true });
    } else if (command === 'portrait') {
      const profile = atlas?.profiles.get(id);
      const artwork = portraitAt(book.number, chapter.number, id);
      if (!profile || !artwork) return;
      const image = byId('portrait-dialog-image');
      image.src = artwork.href;
      image.alt = profile.name + ' · Tam boy yağlıboya illüstrasyon';
      byId('portrait-dialog-title').textContent = profile.name;
      portraitDialog.showModal();
    } else if (command === 'focus') {
      const pin = pins.find(entry => entry.id === id);
      if (pin) map.focus(pin.anchor);
      if (window.matchMedia('(max-width: 950px)').matches) mapCard.scrollIntoView({ block: 'nearest' });
    }
  }
  content.addEventListener('click', handleAction);
  selectedList.addEventListener('click', handleAction);

  const map = new AtlasMap({
    embedded,
    signal,
    viewport: byId('viewport'),
    image: byId('map-image-layer'),
    markers: byId('markers'),
    loading: byId('map-loading'),
    zoomIn: byId('zoom-in'),
    zoomOut: byId('zoom-out'),
    onChoose: pin => {
      if (isExpanded()) {
        const header = element('div', 'popup-heading');
        const close = element('button', 'icon-button', '×');
        close.type = 'button';
        close.setAttribute('aria-label', 'Kapat');
        close.addEventListener('click', () => { fullscreenPeople.hidden = true; });
        header.append(element('strong', '', pin.name), close);
        fullscreenPeople.replaceChildren(header, element('p', '', pin.placeName), element('small', '', labels[pin.status]));
        fullscreenPeople.hidden = false;
        return;
      }
      openCharacter(pin.id);
      if (embedded || window.matchMedia('(max-width: 950px)').matches) content.scrollIntoView({ block: 'nearest' });
      content.querySelector('[data-action="close"]')?.focus({ preventScroll: true });
    },
  });

  function isExpanded() {
    return root.fullscreenElement === mapCard || mapCard.classList.contains('is-expanded');
  }

  function synchronizeFullscreen() {
    const expanded = isExpanded();
    const label = expanded ? 'Tam ekrandan çık' : 'Tam ekran';
    expandButton.setAttribute('aria-label', label);
    expandButton.title = label;
    if (!embedded) document.body.classList.toggle('map-expanded', expanded);
    if (!expanded) fullscreenPeople.hidden = true;
  }

  async function toggleFullscreen() {
    if (root.fullscreenElement === mapCard) {
      await document.exitFullscreen();
    } else if (mapCard.classList.contains('is-expanded')) {
      mapCard.classList.remove('is-expanded');
    } else {
      try {
        if (!mapCard.requestFullscreen) throw new Error('Fullscreen API unavailable');
        await mapCard.requestFullscreen();
      } catch {
        mapCard.classList.add('is-expanded');
      }
    }
    synchronizeFullscreen();
  }

  bookPicker.replaceChildren(...books.map(entry => new Option(
    (entry.prequel ? 'Öncül Kitap' : entry.number + '. Kitap') + ' · ' + entry.title,
    entry.number,
  )));
  bookPicker.addEventListener('change', () => {
    const next = bookAt(Number(bookPicker.value));
    if (!next || next === book) return;
    book = next;
    chapter = book.chapters[0];
    activeId = null;
    loadChapter();
  });
  chapterPicker.addEventListener('change', () => {
    const next = chapterAt(book, Number(chapterPicker.value));
    if (!next || next === chapter) return;
    chapter = next;
    loadChapter();
  });

  byId('zoom-in').addEventListener('click', () => map.zoomBy(1.35));
  byId('zoom-out').addEventListener('click', () => map.zoomBy(1 / 1.35));
  fitButton.addEventListener('click', () => map.fit(pins.map(pin => pin.anchor)));
  byId('map-reset').addEventListener('click', () => map.reset());
  expandButton.addEventListener('click', toggleFullscreen);
  on(document, 'fullscreenchange', synchronizeFullscreen);
  on(document, 'keydown', event => {
    if (event.key === 'Escape' && mapCard.classList.contains('is-expanded')) toggleFullscreen();
  });
  byId('sources-button').addEventListener('click', () => byId('sources-dialog').showModal());

  loadChapter();
}

if (document.getElementById('atlas')) mountAtlas(document);
