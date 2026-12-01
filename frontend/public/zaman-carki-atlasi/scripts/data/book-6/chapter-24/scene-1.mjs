export default {
  title: 'Elçilik Heyeti',
  place: 'cairhienWiseOnes',
  summary: 'Egwene, Cairhien’de Beyaz Kule heyetini görür ve Bilgelerin çadırlarına döner.',
  facts: {
    indirian: {
      name: 'Indirian',
      bio: 'Codarra Aiellerinin klan şefi.',
    },
    mangin: {
      bio: 'Taardad Aiellerinin Jindo boyundan bir savaşçı. Cairhien’de bir adamı öldürdüğü için idam edilmiştir.',
    },
  },
  locations: [
    ['egwene', 'cairhienStreet'],
    ['egwene', 'cairhienWiseOnes'],
    ['berelain', 'cairhienWiseOnes'],
    ['amys', 'cairhienWiseOnes'],
    ['bair', 'cairhienWiseOnes'],
    ['sorilea', 'cairhienWiseOnes'],
    ['rhuarc', 'cairhienWiseOnes'],
    ['timolan', 'cairhienWiseOnes'],
    ['indirian', 'cairhienWiseOnes'],
    ...['coiren', 'katerine', 'erian', 'nesune', 'galina'].map(id => [
      id, 'cairhienStreet', 'reported', 'Egwene şehirde Beyaz Kule heyetini görür. Üyeleri tek tek tanımaz.',
    ]),
  ],
  mentions: [
    'elaida', 'dyelin', 'rand', 'gawyn', 'mangin', 'coiren', 'katerine', 'erian',
    'nesune', 'galina',
  ],
};
