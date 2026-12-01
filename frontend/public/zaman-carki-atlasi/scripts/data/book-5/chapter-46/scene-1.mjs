export default {
  title: 'Başka Savaşlar, Başka Silahlar',
  place: 'cairhienSunPalaceHall',
  summary: 'Rand ve beraberindekiler Jangai Kapısı’ndan Cairhien’e girip Güneş Sarayı’na varır.',
  facts: {},
  locations: [
    ...['moiraine', 'hadnan-kadere'].map(id => [id, 'cairhienEastWagons', 'approximate']),
    ...['rand', 'aviendha', 'asmodean', 'sulin', 'enaila', 'meilan', 'edorion', 'torean', 'dobraine', 'colavaere']
      .map(id => [id, 'cairhienSunPalaceHall']),
  ],
  mentions: ['isendre', 'thom', 'lews-therin', 'sammael'],
};
