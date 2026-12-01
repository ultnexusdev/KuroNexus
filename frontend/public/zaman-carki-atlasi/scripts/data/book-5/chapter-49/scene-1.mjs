const passengers = [
  'nynaeve', 'elayne', 'birgitte', 'thom', 'juilin-sandar', 'uno', 'ragan',
  'nicola', 'areina', 'marigan',
];

export default {
  title: 'Boannda’ya',
  place: 'salidarLanding',
  summary: 'Irmakyılanı Boannda’da durur ve yolcuları Salidar yakınlarında kıyıya bırakır.',
  facts: {
    nicola: { name: 'Nicola', bio: 'Samara’dan kaçan, Irmakyılanı yolculuğunda Nynaeve’in yakınlık kurduğu bir mülteci.' },
    areina: { name: 'Areina', bio: 'Illian’da yemin etmiş bir Boru Avcısı ve Samara’dan ayrılan mültecilerden biri.' },
    marigan: { name: 'Marigan', bio: 'Samara’da bitkilerle şifa dağıtan ve iki oğluyla şehirden kaçan bir kadın.' },
    shemerin: {
      aliases: ['Shemerin Sedai'],
      bio: 'Sarı Ajah’tan bir Aes Sedai. Elaida’nın emriyle Kabuledilmişliğe indirildiği bildirilir.',
    },
  },
  locations: [
    ...[...passengers, 'agni-neres'].map(id => [id, 'boanndaDock']),
    ...passengers.map(id => [id, 'salidarLanding', 'approximate']),
    ['agni-neres', 'eldarRiverserpentSalidar', 'approximate'],
  ],
  mentions: [
    'elaida', 'pedron-niall', 'davram-bashere', 'tenobia', 'easar', 'egwene',
    'amys', 'rand', 'mat', 'couladin', 'aviendha', 'lan', 'sheriam', 'masema',
  ],
};
