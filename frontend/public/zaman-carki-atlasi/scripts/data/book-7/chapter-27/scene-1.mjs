export default {
  title: 'Yalnızlık',
  place: 'ghealdanPerrinArrival',
  summary: 'Cairhien’de Rand ve Perrin’in yolları ayrılır. Perrin, yanındaki grupla Ghealdan’a geçer.',
  facts: {
    karldin: {
      name: 'Karldin',
      bio: 'Loial’a Ogier yurtlarına yapacağı yolculukta eşlik eden bir Asha’man.',
    },
    'fager-neald': {
      name: 'Fager Neald', aliases: ['Neald'],
      bio: 'Perrin Aybara’nın Ghealdan’daki grubuna eşlik eden iki Asha’mandan biri.',
    },
    'bertain-gallenne': {
      name: 'Bertain Gallenne', aliases: ['Gallenne'],
      bio: 'Mayene’nin Kanatlı Muhafızları’nın komutanı. Berelain’e bağlıdır.',
    },
    canler: {
      name: 'Canler',
      bio: 'Siyah Kule’de, Asha’manların eşleriyle kurduğu bağın örgüsünü bilen ve bunu diğerlerine öğreten Asha’man.',
    },
  },
  locations: [
    ...['rand', 'dobraine'].map(id => [id, 'cairhienSunPalaceHall']),
    ...['loial', 'karldin'].map(id => [id, 'cairhienSunPalaceCorridor']),
    ...['perrin', 'faile', 'aram', 'bain', 'chiad', 'sulin', 'selande', 'gaul', 'jur-grady', 'fager-neald',
      'edarra', 'seonid-traighan', 'masuri-sokawa', 'dannil-lewin', 'berelain', 'havien-nurelle', 'bertain-gallenne']
      .map(id => [id, 'ghealdanPerrinArrival', 'approximate']),
  ],
  mentions: ['alliandre', 'masema', 'saldaea-false-dragon', 'canler'],
};
