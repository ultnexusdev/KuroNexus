const pursuit = ['perrin', 'loial', 'gaul', 'dobraine', 'havien-nurelle', 'rhuarc', 'nandera', 'sulin',
  'amys', 'sorilea'];
const reinforcement = ['dannil-lewin', 'aram', 'alanna', 'verin', 'bera-harkin', 'kiruna-nachiman',
  'merana', 'masuri-sokawa', 'faeldrin-harella', 'rafela-cindal', 'seonid-traighan', 'ban-al-seen'];

export default {
  title: 'Mesaj',
  place: 'cairhienTarValonPursuit',
  summary: 'Perrin Alguenya’yı geçip heyetin peşinden kuzeye gider. İki Nehirliler ve Aes Sedailer yolda gruba katılır.',
  facts: {},
  locations: [
    ...['perrin', 'loial', 'gaul'].map(id => [id, 'cairhienAlguenyaCrossing', 'approximate']),
    ...[...pursuit, ...reinforcement].map(id => [id, 'cairhienTarValonPursuit', 'approximate']),
  ],
  mentions: ['rand', 'faile', 'berelain', 'coiren', 'timolan', 'erith', 'artur', 'guaire', 'raolin'],
};
