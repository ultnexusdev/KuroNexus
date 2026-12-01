export default {
  title: 'Koparılıp Alınmış',
  place: 'samaraSouthWagon',
  summary: 'Birgitte fiziksel dünyada kumpanyanın kampında belirir. Elayne, Muhafız bağı kurar.',
  facts: {
    birgitte: {
      bio: 'Yayıyla tanınan bir Valere Borusu Kahramanı. Tel’aran’rhiod’dan fiziksel dünyaya çekildi ve Elayne Trakand’ın Muhafız bağıyla bağlıdır. Teadra önceki yaşamlarından birindeki adıdır.',
    },
  },
  locations: [
    ...['elayne', 'thom', 'juilin-sandar', 'birgitte'].map(id => [id, 'samaraSouthWagon', 'approximate']),
    ['nynaeve', 'samaraSouthCamp', 'approximate'],
  ],
  mentions: ['lini-eltring', 'moghedien'],
};
