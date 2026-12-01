export default {
  title: 'Sienda’da Küçük Bir Oda',
  place: 'siendaLightOfTruth',
  summary: 'Yolcular Amador’u geçip Sienda’ya varır ve Gerçeğin Işığı Hanı’nda kalır.',
  facts: {
    'valan-luca': { name: 'Valan Luca', aliases: ['Luca'], bio: 'Hayvan gösterileri de düzenleyen gezici bir kumpanyanın sahibi.' },
    elayne: { aliases: ['Elayne', 'Elayne Trakand', 'Andor’un veliahtı', 'Caryla', 'Morelin', 'Leydi Morelin'] },
    nynaeve: { aliases: ['Nynaeve', 'Nynaeve al’Meara', 'Hikmet', 'Maryim', 'Nana'] },
  },
  locations: [
    ['valan-luca', 'siendaWestRoad', 'approximate'],
    ...['nynaeve', 'elayne', 'thom', 'juilin-sandar'].map(id => [id, 'siendaLightOfTruth']),
  ],
  mentions: ['ronde-macura', 'narenwin-barda', 'egwene', 'rand'],
};
