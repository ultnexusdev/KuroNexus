const camp = ['perrin', 'faile', 'ihvon', 'raen', 'ila', 'aram', 'ban-al-seen'];

export default {
  title: 'Tuatha’anlar Arasında',
  place: 'waterwoodTuathaanCamp',
  summary: 'Yaralılar Suormanı’nın batısındaki Gezgin kampına ulaşır.',
  facts: {
    'davram-bashere': {
      name: 'Davram Bashere', aliases: ['Bashere', 'Lord Bashere', 'Davram'],
      bio: 'Saldaea ordusunun başkomutanı ve Bashere, Tyr ve Sidona Lordu. Kraliçe Tenobia’nın amcası ve Faile’in babası.',
    },
    faile: {
      bio: 'Doğum adı Zarine Bashere olan bir Valere Borusu Avcısı. Davram Bashere’nin kızı ve Kraliçe Tenobia’nın kuzenidir. Faile, Kadim Lisan’da “şahin” demektir.',
    },
  },
  locations: [
    ...camp.map(id => [id, 'waterwoodTuathaanCamp', 'approximate']),
    ...['gaul', 'bain', 'chiad'].map(id => [id, 'waterwoodTuathaanOutskirts', 'approximate']),
  ],
  mentions: ['elyas', 'egwene', 'davram-bashere', 'tenobia'],
};
