export default {
  title: 'Ziyaretler',
  place: 'towerMatRoom',
  summary: 'Beyaz Kule’de Mat’in odasına art arda ziyaretçiler gelir.',
  facts: {
    mat: { bio: 'Abell Cauthon’un oğlu ve bir İki Nehirli. Yaşadığı sürece Valere Borusu’yla bağı vardır. Shadar Logoth hançeriyle olan bağı kopmuştur.' },
    'huan-siuan': { name: 'Huan (Siuan’ın amcası)', aliases: ['Huan'], kind: 'history', bio: 'Siuan Sanche’ın, kumara düşkünlüğüyle hatırladığı amcası.' },
  },
  locations: [
    ...['mat', 'siuan', 'leane', 'selene'].map(id => [id, 'towerMatRoom']),
    ['selene', 'seleneAfterTowerVisit'],
  ],
  mentions: ['abell', 'tam', 'rand', 'moiraine', 'egwene', 'nynaeve', 'baalzamon', 'huan-siuan'],
};
