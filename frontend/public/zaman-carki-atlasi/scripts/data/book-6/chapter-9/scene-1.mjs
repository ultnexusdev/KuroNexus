export default {
  title: 'Planlar',
  place: 'fortressOfLight',
  summary: 'Pedron Niall Amador’da haberleri değerlendirir. Morgase ve beraberindekiler kale dışındadır.',
  facts: {
    'abdel-omerna': {
      name: 'Abdel Omerna', aliases: ['Omerna'],
      bio: 'Işığın Çocukları’nın görünürdeki istihbarat şefi. Pedron Niall’a bağlıdır.',
    },
    balwer: {
      name: 'Sebban Balwer', aliases: ['Balwer'],
      bio: 'Pedron Niall’ın sekreteri ve Işığın Çocukları’nın gerçek istihbarat şefi.',
    },
    asunawa: {
      name: 'Asunawa',
      bio: 'Işığın Çocukları içindeki Işığın Sorgulayıcıları’nın başındaki isim.',
    },
  },
  locations: [
    ...['pedron-niall', 'abdel-omerna', 'balwer'].map(id => [id, 'fortressOfLight']),
    ...['morgase', 'basel-gill', 'paitr'].map(id => [id, 'amadorOutskirts', 'approximate']),
  ],
  mentions: [
    'mattin-stepaneos', 'davram-bashere', 'tenobia', 'rand', 'alliandre', 'masema',
    'jaichim-carridin', 'tedosian', 'estanda', 'darlin', 'eamon-valda', 'logain',
    'asunawa', 'elayne', 'gawyn', 'galad', 'arymilla', 'naean', 'jarid',
  ],
};
