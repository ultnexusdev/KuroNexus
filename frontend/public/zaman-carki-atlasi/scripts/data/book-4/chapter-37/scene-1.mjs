const atTheStand = [
  'rand', 'mat', 'aviendha', 'rhuarc', 'heirn', 'couladin', 'moiraine', 'lan',
  'egwene', 'amys', 'bair', 'melaine', 'seana', 'adelin', 'hadnan-kadere',
  'keille-shaogi', 'jasin-natael', 'isendre',
];

export default {
  title: 'Imre Dayanağı',
  place: 'imreStand',
  summary: 'Aiel grupları ve kervan Imre Dayanağı’na varır.',
  facts: {
    adelin: { name: 'Adelin', bio: 'Mızrağın Kızlarından bir Aiel gözcüsü.' },
    'jasin-natael': { name: 'Jasin Natael', aliases: ['Natael'], bio: 'Hadnan Kadere’nin kervanıyla yolculuk eden bir âşık.' },
    isendre: { name: 'Isendre', bio: 'Hadnan Kadere’nin kervanında yolculuk eden genç bir kadın.' },
  },
  locations: atTheStand.map(id => [id, 'imreStand', 'approximate']),
  mentions: ['elayne', 'thom'],
};
