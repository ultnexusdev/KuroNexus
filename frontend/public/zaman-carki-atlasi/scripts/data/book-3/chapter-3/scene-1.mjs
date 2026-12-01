export default {
  title: 'Ovadan Haberler',
  place: 'mistMountainsCamp',
  summary: 'Leya’nın Almoth Ovası’ndan getirdiği haber Puslu Dağlar’daki kampta konuşulur.',
  facts: {},
  locations: [
    ...['perrin', 'rand', 'moiraine', 'lan', 'uno', 'loial', 'min'].map(id => [id, 'mistMountainsCamp', 'approximate']),
    ['leya', 'mistMountainsCamp', 'reported', 'Moiraine, Leya’nın kamptaki sarsıntıda başını yaraladığını söylüyor.', { retainReport: true }],
  ],
  mentions: [],
};
