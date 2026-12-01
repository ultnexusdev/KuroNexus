export default {
  title: 'Gölgeden Çıkmak',
  place: 'falmeStreet',
  summary: 'Falme’deki gruplar farklı yollara ayrılır. Şehrin dışında Beyazpelerinler toplanır.',
  facts: {
    egwene: { bio: 'Bran ile Marin al’Vere’nin kızı ve Beyaz Kule acemisi. Toprak akışlarında güçlüdür. Seanchanların elinde Tuli adıyla damane olarak tutulmuştu.' },
    ingtar: { bio: 'Fal Dara’nın Shienarlı subayı ve Valere Borusu’nu arayan birliğin komutanı. Geçmişte Gölge’ye bağlı bir Karanlıkdostuydu.' },
    'aedwin-cole': { name: 'Aedwin Cole', aliases: ['Aedwin'], bio: 'Kaptan Bayle Domon’un gemisi Spray’in tayfasından.' },
  },
  locations: [
    ...['nynaeve', 'elayne', 'min', 'egwene'].map(id => [id, 'falmeStreet']),
    ...['seta', 'renna'].map(id => [id, 'falmeDamaneQuarters']),
    ...['bayle-domon', 'yarin-maeldan', 'aedwin-cole'].map(id => [id, 'falmeHarbor']),
    ['geofram', 'falmeBattlefield', 'approximate'],
    ['jaret-byar', 'falmeRoad', 'approximate'],
    ...['rand', 'mat', 'perrin', 'hurin', 'ingtar'].map(id => [id, 'falmeAlley']),
  ],
  mentions: ['siuan'],
};
