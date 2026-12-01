const atTheCamp = [
  'rand', 'asmodean', 'mat', 'moiraine', 'egwene', 'lan', 'aviendha', 'rhuarc',
  'amys', 'bair', 'melaine', 'adelin', 'heirn', 'bael', 'jheran',
];

export default {
  title: 'Rhuidean Tuzakları',
  place: 'alcairDalCamp',
  summary: 'Rhuidean’daki karşılaşmanın ardından Rand ve yanındaki kişi Alcair Dal’a döner.',
  facts: {
    graendal: { name: 'Graendal', kind: 'lore', bio: 'Efsaneler Çağı’nda Gölge’ye katılan Terkedilmişlerden biri.' },
    asmodean: {
      aliases: ['Jasin Natael', 'Natael'],
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Jasin Natael adıyla âşık kılığında dolaşır ve Rand’a saidin’i kullanmayı öğretmeyi kabul eder.',
    },
    lanfear: {
      aliases: ['Selene', 'Gecenin Kızı', 'Daughter of the Night', 'Mierin', 'Mierin Sedai', 'Keille', 'Keille Shaogi'],
      bio: 'Efsaneler Çağı’nda Mierin adıyla tanınan bir Terkedilmiş. Karanlık Varlık’ın zindanında açılan deliğe yol açan araştırmaya katılmıştır. Selene ve Keille Shaogi adlarını kullanır.',
    },
  },
  redirects: {
    'jasin-natael': 'asmodean',
    mierin: 'lanfear',
    'keille-shaogi': 'lanfear',
  },
  locations: [
    ...['rand', 'asmodean', 'lanfear'].map(id => [id, 'rhuideanPlaza']),
    ['lanfear', 'lanfearLeftRhuidean'],
    ...atTheCamp.map(id => [id, 'alcairDalCamp', 'approximate']),
    ...['couladin', 'sevanna'].map(id => [
      id, 'shaidoLeftAlcairDal', 'reported', 'Rhuarc, Shaidolarla birlikte ayrıldıklarını söyler. Sonraki konumları bilinmiyor.', { retainReport: true },
    ]),
    ['isendre', 'alcairDalFair', 'reported', 'Panayırda olduğu bildirilir.', { retainReport: true }],
  ],
  mentions: ['sammael', 'demandred', 'rahvin', 'graendal'],
};
