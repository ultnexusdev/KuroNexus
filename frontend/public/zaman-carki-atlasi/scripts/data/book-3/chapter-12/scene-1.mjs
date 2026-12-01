export default {
  title: 'Amyrlin Makamı',
  place: 'amyrlinStudy',
  summary: 'Verin, Beyaz Kule’de Amyrlin’le görüşür. Saldaea’dan gelen haber konuşulur.',
  facts: {},
  locations: [
    ...['siuan', 'verin', 'leane'].map(id => [id, 'amyrlinStudy']),
    ['saldaea-false-dragon', 'saldaea', 'reported', 'Siuan, Mazrim Taim’in Saldaea’da Aes Sedai’nin elinde olduğunu söylüyor.', { retainReport: true }],
  ],
  mentions: ['rand', 'moiraine', 'mat', 'egwene', 'nynaeve', 'elayne'],
};
