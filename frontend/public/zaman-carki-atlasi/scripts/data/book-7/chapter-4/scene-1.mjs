export default {
  title: 'Cairhien’de',
  place: 'cairhienSunPalaceHall',
  summary: 'Kafilenin bir kısmı dışarıda kalırken Perrin ve Rand Güneş Sarayı’na girer.',
  facts: {
    selande: {
      name: 'Selande Darengil', aliases: ['Selande'],
      bio: 'Cairhien saray çevresinden, Aiel geleneklerini benimseyen genç soylulardan biri.',
    },
  },
  locations: [
    ...['rand', 'perrin', 'loial', 'min', 'dobraine', 'havien-nurelle', 'dashiva', 'sulin']
      .map(id => [id, 'cairhienJangaiGate']),
    ['damer-flinn', 'cairhienGoldenDawnHill', 'approximate'],
    ...['rand', 'perrin', 'loial', 'min', 'dobraine', 'havien-nurelle', 'dashiva', 'sulin', 'aram', 'selande']
      .map(id => [id, 'cairhienSunPalaceHall']),
    ...['bain', 'chiad'].map(id => [id, 'cairhienGate']),
    ['faile', 'cairhienSunPalaceQuarters', 'reported', 'Selande, Faile’in sarayda Colavaere’in maiyetinde olduğunu söyler.'],
  ],
  mentions: ['colavaere', 'erith'],
};
