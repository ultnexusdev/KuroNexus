export default {
  title: 'Bir Plan',
  place: 'falmeHarborInn',
  summary: 'Min, Nynaeve ve Elayne’i Falme’de Bayle Domon’la buluşturur.',
  facts: {},
  locations: [
    ...['min', 'nynaeve', 'elayne', 'bayle-domon'].map(id => [id, 'falmeHarborInn']),
    ['egwene', 'falmeDamaneQuarters'],
  ],
  mentions: ['rand', 'turak'],
};
