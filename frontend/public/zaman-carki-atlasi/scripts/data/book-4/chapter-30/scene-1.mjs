const travelers = ['perrin', 'faile', 'loial', 'gaul', 'bain', 'chiad', 'alvere'];

export default {
  title: 'Meşenin Ötesinde',
  place: 'westwoodSickhousePath',
  summary: 'Marin gruba Batıormanı’nda yol gösterir. Eski hasta evine giden patikada iki Muhafızla karşılaşırlar.',
  facts: {
    ihvon: { name: 'Ihvon', bio: 'Aes Sedailere bağlı bir Muhafız. Tomas’la birlikte Batıormanı’ndaki sığınağı gözetir.' },
  },
  locations: [
    ['bran', 'inn'],
    ['cenn', 'stables'],
    ...[...travelers, 'tomas', 'ihvon'].map(id => [id, 'westwoodSickhousePath', 'approximate']),
  ],
  mentions: ['lord-luc', 'tam', 'abell', 'natti-cauthon', 'bodewhin-cauthon', 'eldrin-cauthon', 'haral', 'alsbet', 'daise',
    'adora-aybara', 'deselle-aybara', 'paet-aybara'],
};
