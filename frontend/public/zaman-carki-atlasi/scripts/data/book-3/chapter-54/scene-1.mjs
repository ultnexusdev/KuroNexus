export default {
  title: 'Taşın İçinde',
  place: 'stoneOfTear',
  summary: 'Birden fazla grup Tear Taşı’nın içine girer.',
  facts: {
    rhuarc: { bio: 'Taardad Aiellerinin Dokuz Vadi boyundan bir klan şefi. Eskiden Kızıl Kalkan savaşçı topluluğunun üyesiydi.' },
    darlin: { name: 'Yüksek Lord Darlin', aliases: ['Darlin', 'Lord Darlin'], bio: 'Tear’ın Yüksek Lordlarından biri ve usta bir kılıç dövüşçüsü.' },
  },
  locations: [
    ...['rhuarc', 'gaul'].map(id => [id, 'tearRooftops']),
    ...['mat', 'juilin-sandar', 'rand', 'darlin'].map(id => [id, 'stoneOfTear']),
    ...['egwene', 'elayne', 'nynaeve', 'amico-nagoyin'].map(id => [id, 'stoneCells']),
  ],
  mentions: ['hopper', 'faile', 'perrin', 'joiya-byir', 'liandrin'],
};
