export default {
  title: 'İlk İddia',
  place: 'falmeHouse',
  summary: 'Min Falme’deki bir eve ulaşır. Jaret Byar doğuya doğru yola devam eder.',
  facts: {},
  locations: [
    ...['min', 'rand', 'lanfear'].map(id => [id, 'falmeHouse']),
    ['egwene', 'falmeStreet', 'approximate', 'Nynaeve’i bulmak için evden ayrılıyor.'],
    ...['birgitte', 'artur'].map(id => [id, 'falmeStreet', 'approximate']),
    ['bayle-domon', 'falmeOffshore', 'approximate'],
    ['jaret-byar', 'falmeRoad', 'approximate', 'Falme’den doğuya ilerliyor. Kesin konumu belirtilmiyor.'],
    ['dain-bornhald', 'tarValonVicinity', 'reported', 'Byar, Dain’in Tar Valon çevresinde olduğunu düşünüyor.', { retainReport: true }],
  ],
  mentions: ['nynaeve', 'elayne', 'ishamael', 'lews-therin', 'geofram', 'pedron-niall', 'perrin'],
};
