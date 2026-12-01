const travelers = [
  'egwene', 'aviendha', 'moiraine', 'lan', 'hadnan-kadere', 'isendre', 'adelin',
  'rand', 'mat', 'asmodean', 'amys', 'rhuarc', 'bael', 'dhearic', 'han', 'jheran', 'sorilea', 'melaine',
];

export default {
  title: '“Beşte Birini Size Veriyorum”',
  place: 'seleanApproach',
  summary: 'Kafile geçidin batı ağzına, Cairhien sınırındaki Selean çevresine ulaşır.',
  facts: {},
  locations: travelers.map(id => [id, 'seleanApproach', 'approximate']),
  mentions: ['couladin', 'timolan', 'bair', 'enaila', 'nynaeve'],
};
