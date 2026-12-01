export default {
  title: 'Armağanlar',
  place: 'cairhienSunPalaceQuarters',
  summary: 'Rand Cairhien’e dönmüştür. Beyaz Kule heyetinden üç üye Rand’la görüşür.',
  facts: {
    'harine-din-togara': {
      name: 'Harine din Togara İki Rüzgâr',
      aliases: ['Harine', 'Harine din Togara Two Winds'],
      bio: 'Deniz Halkı’ndan bir Dalga Hanımı. Cairhien’de Rand’la görüşmek ister.',
    },
  },
  locations: [
    ['egwene', 'cairhienLongMan'],
    ['gawyn', 'cairhienLongMan'],
    ['rand', 'cairhienSunPalaceQuarters'],
    ['egwene', 'cairhienSunPalaceQuarters'],
    ['somara', 'cairhienSunPalaceQuarters'],
    ['coiren', 'cairhienSunPalaceQuarters'],
    ['nesune', 'cairhienSunPalaceQuarters'],
    ['galina', 'cairhienSunPalaceQuarters'],
    ['harine-din-togara', 'cairhienSeaFolkShip', 'reported', 'Egwene ile Rand, Deniz Halkı gemisindeki görüşme isteğini konuşur.', { retainReport: true }],
  ],
  mentions: [
    'berelain', 'erian', 'harine-din-togara', 'moiraine', 'alviarin', 'elayne', 'nynaeve', 'lews-therin',
    'beldeine',
  ],
};
