export default {
  title: 'Saidin',
  place: 'mistMountainsFissure',
  summary: 'Leya, Moiraine’le görüşür. Perrin, Rand’la kampın yakınındaki kaya yarığında konuşur.',
  facts: {
    masuto: { name: 'Masuto', bio: 'Yenidendoğan Ejder’in kampındaki Shienarlı askerlerden biri.' },
    rand: { bio: 'Tam al’Thor’un büyüttüğü İki Nehirli genç ve Yenidendoğan Ejder. Saidin’i yönlendirebilir. İki avucunda da balıkçıl damgası vardır. Kurtlar onu Gölgekatili diye tanır.' },
  },
  locations: [
    ...['perrin', 'moiraine', 'lan', 'leya', 'masuto', 'loial', 'min', 'uno', 'masema', 'ragan'].map(id => [
      id, 'mistMountainsCamp', 'approximate',
    ]),
    ['rand', 'mistMountainsFissure', 'approximate'],
  ],
  mentions: ['mat', 'baalzamon'],
};
