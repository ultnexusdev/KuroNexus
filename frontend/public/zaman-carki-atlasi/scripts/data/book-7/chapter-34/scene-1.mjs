export default {
  title: 'Ta’veren',
  place: 'cairhienWhiteSpray',
  summary: 'Rand ve heyeti Beyaz Serpinti’ye çıkar. Merana ile Rafela, Deniz Halkı’yla görüşmeleri sürdürmek için gemide kalır.',
  facts: {
    'harine-din-togara': {
      bio: 'Deniz Halkı’nın Shodein klanının Dalga Hanımı ve Cairhien’de Rand’la görüşen heyetin başı. Shalon onun Rüzgârbulucusudur.',
    },
    'shalon-din-togara': {
      name: 'Shalon din Togara Sabah Dalgası', aliases: ['Shalon', 'Shalon din Togara Morning Tide'],
      bio: 'Deniz Halkı’nın Shodein klanının Rüzgârbulucusu. Cairhien’de Harine’in heyetindedir.',
    },
  },
  locations: [
    ...['rand', 'min', 'dashiva', 'damer-flinn', 'jahar-narishma', 'dobraine', 'alanna', 'bera-harkin',
      'rafela-cindal', 'faeldrin-harella', 'merana', 'nandera'].map(id => [id, 'cairhienSunPalaceCourtyard']),
    ...['rand', 'min', 'dashiva', 'damer-flinn', 'jahar-narishma', 'alanna', 'bera-harkin',
      'rafela-cindal', 'faeldrin-harella', 'merana', 'harine-din-togara', 'shalon-din-togara']
      .map(id => [id, 'cairhienWhiteSpray']),
    ...['rand', 'min'].map(id => [id, 'cairhienPalaceReturnRoute']),
  ],
  mentions: ['verin', 'kiruna-nachiman', 'sorilea'],
};
