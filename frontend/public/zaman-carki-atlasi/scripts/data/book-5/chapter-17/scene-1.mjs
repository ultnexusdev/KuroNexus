export default {
  title: 'Batıya Giderken',
  place: 'siendaWestRoad',
  summary: 'Grup Sienda’nın batısında Valan Luca’nın kumpanyasına katılıp Ghealdan yönünde yola çıkar.',
  facts: {
    cerandin: {
      name: 'Cerandin',
      bio: 'Falme’de geride kalan Seanchanlı bir s’redit bakıcısı. Valan Luca’nın kumpanyasında hayvanlarla ilgilenir.',
    },
  },
  locations: ['nynaeve', 'elayne', 'thom', 'juilin-sandar', 'valan-luca', 'cerandin', 'aludra']
    .map(id => [id, 'siendaWestRoad', 'approximate']),
  mentions: ['pedron-niall', 'rand', 'morgase', 'galad'],
};
