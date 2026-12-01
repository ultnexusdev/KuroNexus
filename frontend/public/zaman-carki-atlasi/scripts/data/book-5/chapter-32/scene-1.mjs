export default {
  title: 'Bir Kısa Mızrak',
  place: 'eianrodRandRoom',
  summary: 'Kar fırtınasındaki bölge Seanchan olarak tanınır. Rand ile Aviendha geçitten Eianrod’a döner.',
  facts: {
    morsa: { name: 'Leydi Morsa', aliases: ['Morsa'], bio: 'Falme’de bulunmuş, gümüş geyik başı arması taşıyan Seanchanlı bir soylu.' },
    jalindin: { name: 'Jalindin', bio: 'Seanchan adına soruşturma yürüten Gerçeğin Arayıcıları’ndan biri.' },
    niella: {
      name: 'Niella', bio: 'Aviendha’nın ilk kız kardeşi. Chareen klanının Mızrağın Kızları tarafından gai’shain alınmıştır.',
    },
  },
  locations: [
    ...['rand', 'aviendha', 'morsa', 'jalindin'].map(id => [id, 'snowboundSeanchan']),
    ...['rand', 'aviendha', 'asmodean'].map(id => [id, 'eianrodRandRoom']),
    ['niella', 'eianrodRandRoom', 'reported', 'Asmodean, Aviendha’yı arayan gai’shain’in odaya geldiğini anlatır. Aviendha onun Niella olduğunu söyler.'],
  ],
  mentions: ['egwene', 'niella', 'demandred', 'semirhage', 'lews-therin'],
};
