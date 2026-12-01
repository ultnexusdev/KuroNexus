export default {
  title: 'Şimşek ve Yağmur Gibi',
  place: 'arilynManor',
  summary: 'Egwene, Cairhien’de Beyaz Kule heyetinin kaldığı konağı bulur ve Gawyn’le karşılaşır.',
  facts: {
    'sarene-nemdahl': {
      name: 'Sarene Nemdahl',
      aliases: ['Sarene'],
      bio: 'Beyaz Kule’nin Cairhien heyetindeki Aes Sedai. Moiraine’in Kule yıllarından arkadaşıdır.',
    },
    coiren: {
      name: 'Coiren Saeldain',
      aliases: ['Coiren'],
      bio: 'Gri Ajah mensubu Aes Sedai ve Elaida’nın Cairhien’e gönderdiği heyetin başındaki isim.',
    },
    nesune: {
      name: 'Nesune Bihara',
      aliases: ['Nesune'],
      bio: 'Cairhien’deki Beyaz Kule heyetinde yer alan, kraliyet kütüphanesine ve mühürlere ilgi duyan Aes Sedai.',
    },
    arilyn: {
      bio: 'Cairhienli bir leydi. Beyaz Kule’nin heyetini konağında ağırlamaktadır.',
    },
    beldeine: {
      bio: 'Beyaz Kule’den bir Aes Sedai. Cairhien’e gelerek nehir yakınında bir oda tutmuştur.',
    },
  },
  locations: [
    ['egwene', 'cairhienWiseOnes'],
    ['amys', 'cairhienWiseOnes'],
    ['bair', 'cairhienWiseOnes'],
    ['sorilea', 'cairhienWiseOnes'],
    ['egwene', 'cairhienLongMan'],
    ['gawyn', 'cairhienLongMan'],
    ['egwene', 'arilynManor'],
    ['nesune', 'arilynManor'],
    ['coiren', 'arilynManor'],
    ['erian', 'arilynManor'],
    ['galina', 'arilynManor'],
    ['sarene-nemdahl', 'arilynManor'],
    ['katerine', 'cairhienStreet'],
    ['colavaere', 'cairhienStreet'],
    ['meilan', 'cairhienStreet'],
    ['beldeine', 'cairhienRiversideLodging', 'reported', 'Sarene, Beldeine’in nehir yakınında oda tuttuğunu belirtir.', { retainReport: true }],
  ],
  mentions: [
    'arilyn', 'berelain', 'rhuarc', 'edarra', 'beldeine', 'moiraine', 'rand', 'elayne',
    'morgase',
  ],
};
