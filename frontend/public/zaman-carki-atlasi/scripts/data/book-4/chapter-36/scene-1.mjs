const travelers = [
  'rand', 'mat', 'aviendha', 'rhuarc', 'heirn', 'couladin', 'moiraine',
  'lan', 'egwene', 'amys', 'bair', 'melaine', 'seana',
];

export default {
  title: 'Yanıltmacalar',
  place: 'wastePeddlerMeeting',
  summary: 'Chaendaer’den kuzeybatıya çıkan Aiel grupları, Imre Dayanağı’na ulaşmadan bir çerçi kervanıyla karşılaşır.',
  facts: {
    'hadnan-kadere': { name: 'Hadnan Kadere', aliases: ['Kadere'], bio: 'Aiel Kıraçları’nda bir çerçi kervanıyla yolculuk eden tüccar.' },
    'keille-shaogi': { name: 'Keille Shaogi', aliases: ['Keille'], bio: 'Hadnan Kadere’nin kervanıyla yolculuk eden çerçi ve pazarlıkçı.' },
  },
  locations: [...travelers, 'hadnan-kadere', 'keille-shaogi'].map(id => [id, 'wastePeddlerMeeting', 'approximate']),
  mentions: ['muradin', 'elayne', 'min'],
};
