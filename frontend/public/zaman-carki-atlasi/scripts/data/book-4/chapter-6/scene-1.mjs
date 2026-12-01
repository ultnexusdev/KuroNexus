export default {
  title: 'Eşikler',
  place: 'stoneInterrogationRoom',
  summary: 'Tear Taşı’nda sorgu biter ve grup sonraki adımlarını konuşur.',
  facts: {},
  locations: [
    ...['egwene', 'nynaeve', 'elayne', 'aviendha'].map(id => [id, 'stoneInterrogationRoom']),
    ...['amico-nagoyin', 'joiya-byir'].map(id => [id, 'stoneCells']),
    ['moiraine', 'stoneCorridor'],
  ],
  mentions: ['rand', 'lan', 'berelain', 'sammael', 'liandrin', 'saldaea-false-dragon', 'siuan', 'min', 'morgase', 'gaebril', 'mat'],
};
