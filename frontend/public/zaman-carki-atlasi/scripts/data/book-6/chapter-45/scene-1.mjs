export default {
  title: 'Acı Bir Düşünce',
  place: 'caemlynPalace',
  summary: 'Perrin ve Faile Caemlyn’e gelir. İki Nehirlilerin bir bölümü şehrin batısında kamp kurar.',
  facts: {},
  locations: [
    ...['perrin', 'faile', 'rand', 'min', 'sulin', 'davram-bashere', 'deira'].map(id => [id, 'caemlynPalace']),
    ...['aram', 'dannil-lewin'].map(id => [id, 'caemlynWestCamp', 'approximate']),
    ...['gaul', 'bain', 'chiad'].map(id => [id, 'caemlyn']),
    ['bodewhin-cauthon', 'caemlyn', 'reported',
      'Rand, Bodewhin’in Alanna ve Verin’le Caemlyn’de olduğunu söyler.', { retainReport: true }],
    ['loial', 'hawkwingStedding', 'reported',
      'Perrin, Loial’in dinlenmek için bir stedding’de kaldığını söyler. Haritadaki yer yaklaşık.', { retainReport: true }],
  ],
  mentions: ['alanna', 'verin', 'alsbet', 'moiraine'],
};
