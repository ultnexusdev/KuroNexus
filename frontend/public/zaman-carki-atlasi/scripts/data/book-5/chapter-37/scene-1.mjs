const atTheMenagerie = [
  'nynaeve', 'birgitte', 'cerandin', 'latelle', 'clarine', 'petra',
  'thom', 'juilin-sandar', 'elayne', 'valan-luca', 'uno',
];

export default {
  title: 'Samara’da Gösteriler',
  place: 'samaraMenagerie',
  summary: 'Kumpanya Samara’dan geçerek kasaba yakınındaki çayıra yerleşir. Nynaeve kalabalıkta Uno’yu görür.',
  facts: {},
  locations: atTheMenagerie.map(id => [id, 'samaraMenagerie', 'approximate']),
  mentions: [],
};
