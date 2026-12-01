export default {
  title: 'Yüksek Chasaline',
  place: 'dumaiWellsSouthCamp',
  summary: 'Perrin, Dumai Kuyuları’nın güneyindeki ana ordugâhta esirlerin ve müttefik birliklerin durumunu gözlemler.',
  facts: {
    'elza-penfell': {
      name: 'Elza Penfell', aliases: ['Elza'],
      bio: 'Beyaz Kule’nin esir düşen Dumai Kuyuları heyetindeki Aes Sedailerden biri.',
    },
    'jondyn-barran': {
      name: 'Jondyn Barran', aliases: ['Jondyn'],
      bio: 'Perrin’le Dumai Kuyuları’na gelmiş, yaşı ve tecrübesiyle İki Nehirli okçular arasında öne çıkan bir gönüllü.',
    },
    erian: {
      name: 'Erian Boroleos', aliases: ['Erian'],
      bio: 'Beyaz Kule’nin Cairhien heyetinde yer alan ve Dumai Kuyuları’nda esir düşen bir Aes Sedai.',
    },
    beldeine: {
      name: 'Beldeine Nyram', aliases: ['Beldeine'],
      bio: 'Beyaz Kule’nin Cairhien heyetinde yer almış, Dumai Kuyuları’nda esir düşmüş genç bir Aes Sedai.',
    },
  },
  locations: [
    ...['perrin', 'aram', 'loial', 'dobraine', 'sorilea', 'edarra', 'jondyn-barran', 'nesune', 'erian', 'katerine',
      'coiren', 'sarene-nemdahl', 'elza-penfell', 'beldeine'].map(id => [id, 'dumaiWellsSouthCamp']),
  ],
  mentions: ['faile', 'gaul', 'rand'],
};
