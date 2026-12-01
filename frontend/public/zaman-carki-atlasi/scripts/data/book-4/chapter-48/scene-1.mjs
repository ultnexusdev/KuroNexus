const travelers = [
  'rand', 'aviendha', 'mat', 'egwene', 'moiraine', 'lan', 'rhuarc', 'heirn', 'couladin',
  'amys', 'bair', 'melaine', 'seana', 'hadnan-kadere', 'isendre', 'keille-shaogi', 'jasin-natael',
];

export default {
  title: 'Reddedilen Teklif',
  place: 'coldRocksApproach',
  summary: 'Imre Dayanağı’ndan ayrılan gruplar Soğuk Kayalar Mezrası’nın yakınına ulaşır.',
  facts: {
    'lian-aiel': {
      bio: 'Soğuk Kayalar Mezrası’nın çatıhanımı. Rhuarc’ın eşlerinden biri ve Aviendha’nın teyzesidir. Aviendha ona kardeş-anne der.',
    },
  },
  locations: travelers.map(id => [id, 'coldRocksApproach', 'approximate']),
  mentions: ['lian-aiel', 'elayne', 'min'],
};
