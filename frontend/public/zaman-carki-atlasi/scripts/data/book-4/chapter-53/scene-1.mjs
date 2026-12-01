const atTheInn = ['perrin', 'faile', 'daise', 'alvere', 'alsbet', 'aram', 'loial', 'gaul', 'bain', 'chiad'];
const atTheCouncil = ['tam', 'abell', 'bran', 'cenn'];

export default {
  title: 'Ayrılmanın Bedeli',
  place: 'inn',
  summary: 'Loial ile Gaul Emond Meydanı’na döner. Perrin ve Faile Badeçay Hanı’nda evlenir.',
  facts: {
    perrin: { bio: 'İki Nehirli demirci ve Kurtkardeş. Kurtlar ona Genç Boğa, Emond Meydanı halkı Perrin Altıngöz der. Faile Bashere’nin eşidir.' },
    faile: { bio: 'Doğum adı Zarine Bashere olan bir Valere Borusu Avcısı. Davram Bashere’nin kızı, Kraliçe Tenobia’nın kuzeni ve Perrin Aybara’nın eşidir. Faile, Kadim Lisan’da “şahin” demektir.' },
  },
  locations: [
    ...atTheCouncil.map(id => [id, 'inn']),
    ...['dain-bornhald', 'jaret-byar'].map(id => [id, 'emondOldRoadEntrance']),
    ...['tomas', 'lord-luc'].map(id => [id, 'emondWestDefense']),
    ...['dannil-lewin', 'ban-al-seen', 'wil-al-seen'].map(id => [id, 'innYard']),
    ['lord-luc', 'lucLeftEmond', 'reported', 'Ban ile Faile, Luc’un yaralı halde ayrıldığını söyler. Sonraki konumu bilinmiyor.', { retainReport: true }],
    ...atTheInn.map(id => [id, 'inn']),
  ],
  mentions: ['slayer', 'egwene', 'nynaeve', 'elayne', 'mat', 'rand'],
};
