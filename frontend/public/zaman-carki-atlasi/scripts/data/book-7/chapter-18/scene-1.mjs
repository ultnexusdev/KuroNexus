export default {
  title: 'Sabanın Toprağı Kırdığı Gibi',
  place: 'cairhienSunPalaceStudy',
  summary: 'Rand, Cairhien’de Aiel önderleri ve Berelain’le görüşür. Güneş Sarayı’na yeni bir Aes Sedai gelir.',
  facts: {
    cadsuane: {
      name: 'Cadsuane Melaidhrin',
      aliases: ['Cadsuane'],
      bio: 'Saidin’i yönlendirebilen erkeklerle karşılaşmalarıyla ün kazanmış, Yeşil Ajah mensubu deneyimli bir Aes Sedai.',
    },
  },
  locations: [
    ...['rand', 'merana', 'dashiva', 'jahar-narishma', 'berelain', 'annoura', 'cadsuane', 'idrien-tarsin']
      .map(id => [id, 'cairhienSunPalaceStudy']),
    ['timolan', 'daggerMiagoma', 'reported', 'Timolan’ın Miagoma Aielleriyle Kardeşkatili’nin Hançeri yakınında olduğu bildirilir.',
      { retainReport: true }],
  ],
  mentions: ['sorilea', 'alanna', 'faile', 'dobraine', 'colavaere', 'harine-din-togara', 'lews-therin', 'herid-fel'],
};
