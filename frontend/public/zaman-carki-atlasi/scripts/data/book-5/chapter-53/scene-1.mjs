export default {
  title: 'Solan Sözler',
  place: 'cairhienDockOffice',
  summary: 'Rıhtımdakiler çatışmanın ardından toplanır. Rand Moiraine’in mektubunu açar, Lan Cairhien’den ayrılır.',
  facts: {
    moiraine: {
      bio: 'Cairhien’in Damodred Hanesi’nden, Mavi Ajah’a mensup bir Aes Sedai. Taringail’in kız kardeşi ve Kral Laman’ın yeğenidir. Cairhien rıhtımındaki geçitten sonra akıbeti bilinmiyor.',
    },
    lan: {
      bio: 'Malkier’in son kralı al’Akir ile kraliçesi el’Leanna’nın oğlu ve Yedi Kule’nin Lordu. Moiraine’in eski Muhafızı. Bağı bir Yeşil Ajah Aes Sedai’sine geçmiştir. Aieller ona Aan’allein der.',
    },
  },
  locations: [
    ...['rand', 'lan', 'asmodean', 'mat', 'amys', 'bair', 'melaine', 'sorilea',
      'aviendha', 'egwene', 'dobraine', 'talmanes', 'nalesean', 'daerid', 'enaila']
      .map(id => [id, 'cairhienDockWagons']),
    ...['meilan', 'maringil'].map(id => [id, 'cairhienStreet']),
    ...['rand', 'sulin'].map(id => [id, 'cairhienDockOffice']),
    ['lan', 'cairhienWestDeparture'],
  ],
  mentions: ['moiraine', 'lanfear', 'nynaeve', 'morgase', 'verin', 'alviarin', 'thom', 'rahvin'],
};
