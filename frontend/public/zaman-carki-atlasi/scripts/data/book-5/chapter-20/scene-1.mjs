export default {
  title: 'Jangai Geçidi',
  place: 'taienApproach',
  summary: 'Rand’ın kafilesi Jangai Geçidi’ne girer ve doğu ucundaki Taien’e ulaşır.',
  facts: {
    dhearic: { name: 'Dhearic', bio: 'Reyn Aiellerinin klan şefi.' },
    sulin: {
      bio: 'Rhuidean’daki Kızların Çatısı’nın eski çatıhanımı ve Rand’a eşlik eden Mızrağın Kızları’nın önderi.',
    },
  },
  locations: [
    ...[
      'rand', 'moiraine', 'lan', 'mat', 'asmodean', 'rhuarc', 'dhearic', 'adelin', 'enaila', 'jolien', 'sulin',
    ].map(id => [id, 'taienApproach']),
    ...['egwene', 'aviendha', 'hadnan-kadere'].map(id => [id, 'jangaiEastApproach', 'approximate']),
    ['timolan', 'jangaiNorth', 'reported', 'Miagoma kafilesinden haber alınır. Geçidin kuzeyindeki kesin yerleri belirtilmez.'],
  ],
  mentions: ['couladin', 'elayne', 'nynaeve', 'elaida'],
};
