const arriving = [
  'perrin', 'faile', 'ihvon', 'gaul', 'bain', 'chiad', 'wil-al-seen',
  'ban-al-seen', 'dannil-lewin', 'verin', 'daise', 'cenn',
];

export default {
  title: 'Eksik Yaprak',
  place: 'green',
  summary: 'Perrin ve beraberindekiler Gezgin kampından ayrılıp Emond Meydanı’na varır.',
  facts: {
    perrin: {
      aliases: ['Perrin', 'Genç Boğa', 'Young Bull', 'Perrin Altıngöz', 'Altıngöz', 'Perrin Goldeneyes'],
      bio: 'İki Nehirli demirci ve Kurtkardeş. Kurtlar ona Genç Boğa, Emond Meydanı halkı Perrin Altıngöz der.',
    },
  },
  locations: [
    ...['raen', 'ila', 'aram'].map(id => [id, 'waterwoodTuathaanCamp', 'approximate']),
    ...arriving.map(id => [id, 'green']),
  ],
  mentions: ['slayer', 'tomas', 'morgase', 'alanna'],
};
