export default {
  title: 'Gönderilen Bir Mesaj',
  place: 'seleanCamp',
  summary: 'Egwene, Cairhien’deki çadırında uykuya dalar. Düş görüşmesinde Elayne, kumpanyanın Ghealdan’a yaklaştığını aktarır.',
  facts: {
    latelle: { name: 'Latelle', bio: 'Valan Luca’nın kumpanyasında ayılarla gösteri yapan hayvan eğitmeni.' },
  },
  locations: [
    ['egwene', 'seleanCamp', 'approximate'],
    ...['elayne', 'nynaeve', 'thom', 'juilin-sandar', 'valan-luca', 'cerandin', 'latelle'].map(id => [
      id, 'circusTowardsGhealdan', 'reported', 'Elayne, kumpanyanın Ghealdan’a üç günlük yol uzaklığında olduğunu söyler.',
    ]),
  ],
  mentions: ['aviendha', 'amys', 'bair', 'melaine', 'bael', 'dorindha', 'birgitte', 'gaidal', 'rand', 'couladin'],
};
