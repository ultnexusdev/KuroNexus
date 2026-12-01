export default {
  title: 'Yeni Bir İsim',
  place: 'samaraSouthCamp',
  summary: 'Kumpanya Samara’ya geçmek için hazırlanırken Birgitte kendisini yeni bir adla tanıtır.',
  facts: {
    birgitte: {
      aliases: ['Teadra', 'Maerion'],
      bio: 'Efsanevi okçu ve Valere Borusu Kahramanı. Fiziksel dünyada Elayne Trakand’ın Muhafızıdır. Valan Luca’nın kumpanyasında Maerion adını kullanır. Teadra önceki yaşamlarındaki adlarından biridir.',
    },
  },
  locations: [
    'nynaeve', 'elayne', 'thom', 'juilin-sandar', 'birgitte', 'valan-luca', 'latelle', 'clarine',
    'cerandin', 'petra',
  ].map(id => [id, 'samaraSouthCamp', 'approximate']),
  mentions: ['moghedien', 'gaidal', 'rand'],
};
