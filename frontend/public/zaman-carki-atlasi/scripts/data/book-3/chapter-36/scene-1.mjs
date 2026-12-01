export default {
  title: 'Gecenin Kızı',
  place: 'snowGoose',
  summary: 'Perrin Kar Kazı’nda uyanır. Rand, Murandy’de Manetherendrelle yakınında görülür.',
  facts: {
    baalzamon: { bio: 'Rand ve Perrin’in düşlerinde bu adla beliren, gözleri ve ağzı alevli esrarengiz adam.' },
  },
  locations: [
    ...['perrin', 'loial', 'moiraine', 'lan', 'faile'].map(id => [id, 'snowGoose', 'approximate']),
    ['rand', 'westernMurandyHills', 'approximate', 'Rand, Manetherendrelle’ye yakın Murandy tepelerinde görülür.'],
  ],
  mentions: ['elyas', 'hopper', 'baalzamon', 'lanfear', 'lews-therin', 'ilyena', 'dark'],
};
