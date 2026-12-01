export default {
  title: 'Altı Kat',
  place: 'ebouDarRahadStorehouse',
  summary: 'Mat ve Elayne’in grubu nehri geçip Rahad’daki altı katlı depoya ulaşır.',
  facts: {
    nalesean: {
      bio: 'Aldiaya Hanesi’nden bir Tear soylusu ve Mat Cauthon’un Kızıl El Birliği’nde komutan. Rahad’daki depoda hayatını kaybeder.',
    },
  },
  locations: [
    ...['mat', 'elayne', 'nynaeve', 'lan', 'reanne', 'sumeko', 'chel-vanin', 'beslan', 'nalesean',
      'harnan', 'falion'].map(id => [id, 'ebouDarRahadStorehouse']),
    ['ispan', 'ebouDarRahadStorehouse', 'confirmed', 'Depoda tutsak alındı.'],
  ],
  mentions: ['tylin', 'moghedien'],
};
