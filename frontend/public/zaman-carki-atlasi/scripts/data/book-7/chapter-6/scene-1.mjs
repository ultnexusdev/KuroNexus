export default {
  title: 'Eski Korku, Yeni Korku',
  place: 'cairhienPerrinRooms',
  summary: 'Perrin ve Faile sarayda bir araya gelir. Rand, Berelain’in nerede kaldığını bildirir.',
  facts: {},
  locations: [
    ...['dobraine', 'colavaere', 'aram'].map(id => [id, 'cairhienSunPalaceHall']),
    ...['perrin', 'faile', 'selande', 'min', 'sulin', 'rand'].map(id => [id, 'cairhienPerrinRooms']),
    ['rand', 'cairhienSunPalaceQuarters'],
    ['berelain', 'cairhienSeaFolkShip', 'reported', 'Rand, Berelain’in bir Deniz Halkı gemisinde kaldığını söyler.',
      { retainReport: true }],
  ],
  mentions: ['davram-bashere', 'tenobia', 'dannil-lewin', 'annoura', 'loial', 'havien-nurelle'],
};
