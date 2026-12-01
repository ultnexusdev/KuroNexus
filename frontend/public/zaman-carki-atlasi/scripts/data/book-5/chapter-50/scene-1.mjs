export default {
  title: 'Öğretmen ve Öğrenmek Üzere',
  place: 'salidarInn',
  summary: 'Irmak kıyısından gelen grup Salidar’da Min ve Aes Sedailerle buluşur.',
  facts: {
    'nisao-dachen': { name: 'Nisao Dachen', aliases: ['Nisao', 'Nisao Sedai'], bio: 'Salidar’daki Aes Sedailere katılan Sarı Ajah mensubu.' },
    faolain: { bio: 'Beyaz Kule’de eğitim görmüş, Salidar’daki Aes Sedailerle birlikte olan bir Kabuledilmiş.' },
  },
  locations: [
    ['nisao-dachen', 'salidar'],
    ['ragan', 'salidar', 'reported', 'Uno, Ragan’ın Salidar’da at bulduğunu söyler.'],
    ...['nynaeve', 'elayne', 'sheriam', 'anaiya', 'beonin', 'carlinya', 'morvrin', 'myrelle']
      .map(id => [id, 'salidarCouncil']),
    ...['birgitte', 'marigan', 'thom', 'juilin-sandar', 'uno', 'min', 'gareth-bryne', 'leane',
      'areina', 'nicola', 'faolain', 'siuan', 'nynaeve', 'elayne']
      .map(id => [id, 'salidarInn']),
  ],
  mentions: ['amathera', 'elaida', 'verin', 'egwene', 'moiraine', 'rand', 'theodrin', 'aviendha'],
};
