export default {
  title: 'Gecedeki Gölge',
  place: 'dragonwallInn',
  summary: 'Rand ve Loial, Cairhien dışında saldırıya uğrayınca lonca binasına sığınır. Oradan yeniden kaldıkları hana dönerler.',
  facts: {
    aludra: { name: 'Aludra', bio: 'Havai Fişekçiler Loncası’nın Cairhien’deki üyelerinden biri.' },
    tammuz: { name: 'Tammuz', bio: 'Havai Fişekçiler Loncası’nın Cairhien’deki üyelerinden biri.' }
  },
  locations: [
    ...['rand', 'loial', 'hurin', 'cuale'].map(id => [id, 'dragonwallInn']),
    ['dena', 'bunchOfGrapes'],
    ...['selene', 'aludra', 'tammuz'].map(id => [id, 'illuminatorsHouse']),
    ['selene', 'cairhienSeleneGone', 'reported', 'Selene’nin sonraki fiziksel konumu açıklanmıyor.'],
  ],
  mentions: ['galldrian', 'ingtar'],
};
