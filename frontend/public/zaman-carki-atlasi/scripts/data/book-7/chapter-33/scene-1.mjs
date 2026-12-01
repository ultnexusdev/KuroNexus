export default {
  title: 'Banyo',
  place: 'cairhienRandQuarters',
  summary: 'Rand Güneş Sarayı’ndaki odalarındadır. Min’le konuşur ve Deniz Halkı’yla görüşmeye hazırlanır.',
  facts: {
    min: {
      name: 'Min Farshaw',
      aliases: ['Min', 'Geyik ve Aslan’daki genç kadın', 'Elmindreda', 'Serenla'],
    },
  },
  locations: [
    ...['rand', 'min', 'nandera', 'enaila'].map(id => [id, 'cairhienRandQuarters']),
  ],
  mentions: ['perrin', 'lews-therin', 'cadsuane', 'alanna', 'elayne', 'aviendha', 'berelain'],
};
