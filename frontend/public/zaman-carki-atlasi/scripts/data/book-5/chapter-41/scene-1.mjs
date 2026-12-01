const hill = [
  'weiramon', 'sulin', 'enaila', 'aviendha', 'amys', 'bair', 'sorilea', 'heirn', 'mangin',
];

export default {
  title: 'Kin Tovere’in Zanaatı',
  place: 'cairhienEastTower',
  summary: 'Rand Cairhien’in doğusundaki kuleden kenti kuşatan kuvvetleri gözlemler.',
  facts: {
    weiramon: {
      name: 'Yüksek Lord Weiramon',
      aliases: ['Weiramon'],
      bio: 'Tear’ın Yüksek Lordlarından biri. Cairhien’in doğusunda toplanan destek kuvvetlerine komuta eder.',
    },
    'kin-tovere': {
      name: 'Kin Tovere',
      aliases: ['Tovere'],
      bio: 'Rand’ın Cairhien yakınındaki gözlem kulesinde kullanılan büyük dürbünleri hazırlayan mercek ustası.',
    },
  },
  locations: [
    ...hill.map(id => [id, 'cairhienEastHill', 'approximate']),
    ...['rand', 'egwene', 'moiraine', 'lan', 'rhuarc', 'kin-tovere'].map(id => [id, 'cairhienEastTower', 'approximate']),
    ['couladin', 'cairhienShaidoLine', 'approximate', 'Rand, Couladin’i gözlem kulesindeki dürbünle görür.'],
  ],
  mentions: ['asmodean', 'melaine', 'bael'],
};
