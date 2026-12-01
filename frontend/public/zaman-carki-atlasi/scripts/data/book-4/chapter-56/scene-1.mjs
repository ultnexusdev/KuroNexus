const atTheInn = ['perrin', 'faile'];
const north = ['bran', 'gaul', 'chiad', 'loial', 'aram', 'ban-al-seen', 'wil-al-seen'];
const center = ['alvere', 'daise', 'alsbet', 'bodewhin-cauthon', 'eldrin-cauthon', 'raen', 'ila'];

export default {
  title: 'Altıngöz',
  place: 'inn',
  summary: 'İki Nehir’den gelen gruplar Emond Meydanı’nda buluşur. Beyazpelerinler bölgeden ayrılır.',
  facts: {
    perrin: {
      aliases: ['Perrin', 'Genç Boğa', 'Young Bull', 'Perrin Altıngöz', 'Altıngöz', 'Perrin Goldeneyes', 'Lord Perrin Altıngöz'],
      bio: 'İki Nehirli bir demirci, Kurtkardeş ve Faile Bashere’nin eşi. Kurtlar ona Genç Boğa, Emond Meydanı halkı Lord Perrin Altıngöz der.',
    },
  },
  locations: [
    ...center.map(id => [id, 'green']),
    ...north.map(id => [id, 'emondNorthEntrance']),
    ...['tam', 'alanna', 'ihvon'].map(id => [id, 'emondOldRoadEntrance']),
    ...['haral', 'abell'].map(id => [id, 'emondWestDefense']),
    ...['jon', 'samel'].map(id => [id, 'emondEastDefense']),
    ['verin', 'village'],
    ...['dain-bornhald', 'jaret-byar'].map(id => [id, 'emondNorthEntrance']),
    ['bain', 'emondNorthEntrance'],
    ['peddler', 'emondNorthRoadBeyond', 'approximate', 'Emond Meydanı’nın kuzeyinden yola çıkar. Sonraki varış noktası görülmez.'],
    ...atTheInn.map(id => [id, 'inn']),
  ],
  mentions: ['isam', 'tenobia', 'davram-bashere', 'rand', 'mat'],
};
