export default {
  title: 'Çark Dokuyor',
  place: 'samaraMenagerie',
  summary: 'Galad, Samara’da grupla konuşur. Nynaeve, Uno ve Ragan kumpanya kampına döner.',
  facts: {},
  locations: [
    ['galad', 'samaraStreets'],
    ...['nynaeve', 'uno', 'ragan', 'elayne', 'birgitte'].map(id => [id, 'samaraMenagerie', 'approximate']),
    ...['valan-luca', 'thom', 'juilin-sandar'].map(id => [
      id, 'samara', 'reported', 'Elayne, Nynaeve’i aramak için Samara’ya gittiklerini söyler.',
    ]),
  ],
  mentions: ['moghedien', 'egwene', 'morgase', 'rand', 'masema'],
};
