export default {
  title: 'Alıştırma',
  place: 'towerNoviceRooms',
  summary: 'Liandrin, Beyaz Kule’de Egwene ile Nynaeve’i Ogier Korusu’na çağırır.',
  facts: {
    irella: { name: 'Irella', bio: 'Beyaz Kule’de Nynaeve’le aynı eğitim derecesindeki öğrencilerden biri.' },
    galldrian: { bio: 'Cairhien’in Riatin Hanesi’nden kralı. Ölüm haberi Tar Valon’a ulaşmıştır.' },
  },
  locations: [
    ...['egwene', 'nynaeve', 'min', 'elayne', 'liandrin'].map(id => [id, 'towerNoviceRooms']),
    ['logain', 'tarValon', 'reported', 'Elayne, Logain’i Beyaz Kule’de gördüğünü söylüyor.'],
  ],
  mentions: ['irella', 'galldrian', 'else', 'galad', 'gawyn', 'anaiya', 'sheriam', 'rand', 'moiraine', 'siuan'],
};
