export default {
  title: 'Beklenmedik Bir Teklif',
  place: 'siendaLightOfTruth',
  summary: 'Galad Sienda’da gruba rastlar. Dört yolcu kasabadan ayrılmak için hazırlanır.',
  facts: {
    galad: {
      bio: 'Elayne ve Gawyn’in üvey kardeşi, Damodred Hanesi’nden bir soylu. Eamon Valda’nın terfi ettirdiği bir Işığın Evlatları subayıdır.',
    },
    ailron: { name: 'Kral Ailron', aliases: ['Ailron'], bio: 'Amadicia’nın kralı.' },
  },
  locations: [
    ...['nynaeve', 'elayne', 'thom', 'juilin-sandar'].map(id => [id, 'siendaLightOfTruth']),
    ['galad', 'siendaInnAcrossStreet'],
  ],
  mentions: ['eamon-valda', 'siuan', 'gawyn', 'egwene', 'ailron', 'pedron-niall', 'valan-luca', 'morgase', 'taringail'],
};
