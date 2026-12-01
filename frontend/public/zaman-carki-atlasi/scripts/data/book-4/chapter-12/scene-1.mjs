export default {
  title: 'Tanchico ya da Kule',
  place: 'stoneEgweneRoom',
  summary: 'Egwene uyanır. Tear Taşı’ndaki grup yolculuk planlarını konuşur.',
  facts: {
    'lian-aiel': { name: 'Lian', bio: 'Rhuarc’ın eşlerinden biri ve Aviendha’nın teyzesidir. Aviendha ona kardeş-anne der.' },
    rhuarc: { bio: 'Taardad Aiellerinin Dokuz Vadi boyundan bir klan şefi ve eski bir Kızıl Kalkan. Soğuk Kayalar Mezrası’nı yönetir. Eşleri Amys ve Lian’dır. Aiel klan şeflerinin Rhuidean’da aldığı Ejder işaretini taşır.' },
    amys: { bio: 'Taardad Aiellerinin Dokuz Vadi boyundan bir Bilge ve Düşgören. Eskiden Mızrağın Kızı’ydı. Rhuarc’ın eşlerinden biridir.' },
  },
  locations: [
    ...['egwene', 'elayne', 'nynaeve', 'aviendha', 'moiraine'].map(id => [id, 'stoneEgweneRoom']),
    ...['joiya-byir', 'amico-nagoyin'].map(id => [
      id, 'stoneCells', 'reported', 'Moiraine onları hücrelerinde ölü bulduklarını bildirir.', { retainReport: true },
    ]),
  ],
  mentions: ['amys', 'rhuarc', 'lian-aiel', 'min', 'rand', 'berelain', 'liandrin', 'bair', 'melaine', 'seana', 'gareth-bryne', 'morgase', 'lan', 'bain', 'chiad', 'jolien'],
};
