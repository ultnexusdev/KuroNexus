const officers = ['talmanes', 'daerid', 'nalesean', 'edorion', 'estean', 'meresin'];

export default {
  title: 'Farklı bir Dans',
  place: 'maeroneGoldenStag',
  summary: 'Mat ve subayları Maerone’de görülür. Birlik sabah yola çıkar, Tear’a varmış değildir.',
  facts: {
    olver: { name: 'Olver', bio: 'Shaido saldırısından sonra öksüz kalan, atlarla ilgilenen bir çocuk. Maerone’de Mat Cauthon’un korumasına girer.' },
    edorion: { bio: 'Selorna Hanesi’nden bir Tear soylusu ve Mat Cauthon’un Kızıl El Birliği’ndeki subaylarından biri.' },
    nalesean: { bio: 'Aldiaya Hanesi’nden bir Tear soylusu ve Mat Cauthon’un Kızıl El Birliği’nde komutan.' },
  },
  locations: [
    ...['mat', 'talmanes', 'daerid', 'nalesean', 'edorion', 'olver'].map(id => [id, 'maeroneGoldenStag']),
    ...['mat', 'estean'].map(id => [id, 'maeroneDocks']),
    ...['mat', ...officers].map(id => [id, 'maeroneDeparture', 'approximate']),
  ],
  mentions: ['artur', 'rand', 'saldaea-false-dragon', 'sammael', 'davram-bashere'],
};
