const chiefs = ['rhuarc', 'bael', 'bruan', 'dhearic', 'erim', 'han', 'jheran'];

export default {
  title: 'Oktan Önce',
  place: 'cairhienEastRandTent',
  summary: 'Mat, Rand’ın çadırında sefer planını yorumlar. Rand son hazırlıklar için klan şeflerini toplar.',
  facts: {},
  locations: [
    ['hadnan-kadere', 'cairhienEastWagons', 'approximate'],
    ['mat', 'cairhienEastCamp', 'approximate'],
    ...['lan', 'rand', 'asmodean', 'weiramon', ...chiefs].map(id => [id, 'cairhienEastRandTent', 'approximate']),
  ],
  mentions: ['couladin', 'moiraine', 'egwene', 'perrin', 'faile', 'melindhra', 'lews-therin'],
};
