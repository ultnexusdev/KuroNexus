export default {
  title: 'Kehanette Yazılı Olan',
  place: 'heartOfStone',
  summary: 'Tear Taşı’nın Kalbi ile zindanlarında ve Yıldız Hanı’nda ayrı sahneler izlenir.',
  facts: {
    rand: { bio: 'Tam al’Thor’un büyüttüğü İki Nehirli genç ve Yenidendoğan Ejder. Saidin’i yönlendirebilir ve Callandor’u taşır. Kurtlar onu Gölgekatili diye tanır.' },
    baalzamon: { bio: 'Rand ve Perrin’in düşlerinde de beliren, gözleri ve ağzı alevli esrarengiz adam. Gerçek kimliği henüz kesinleşmemiştir.' },
  },
  locations: [
    ...['rand', 'be-lal', 'moiraine', 'baalzamon'].map(id => [id, 'heartOfStone']),
    ...['egwene', 'elayne', 'nynaeve', 'amico-nagoyin', 'mat', 'juilin-sandar'].map(id => [id, 'stoneCells']),
    ...['perrin', 'faile'].map(id => [id, 'starPrivateRoom']),
  ],
  mentions: ['liandrin', 'hopper', 'ishamael', 'dark', 'lews-therin'],
};
