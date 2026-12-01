export default {
  title: 'Kırık Bir Taç',
  place: 'cairhienSunPalaceHall',
  summary: 'Güneş Sarayı’ndaki görüşmede Colavaere’in yönetimi ve taç üzerindeki iddiası ele alınır.',
  facts: {
    annoura: {
      name: 'Annoura Larisen', aliases: ['Annoura'],
      bio: 'Gri Ajah mensubu Aes Sedai ve Mayene Başı Berelain’in danışmanı.',
    },
    colavaere: {
      bio: 'Cairhien’in Saighan Hanesi’nden soylu ve kısa süreli Güneş Tahtı sahibi. Rand unvanlarını elinden alır ve onu bir çiftliğe sürgüne mahkûm eder.',
    },
  },
  locations: [
    ...['colavaere', 'rand', 'perrin', 'faile', 'loial', 'min', 'sulin', 'dobraine', 'havien-nurelle', 'aram',
      'dashiva', 'jahar-narishma', 'selande', 'annoura'].map(id => [id, 'cairhienSunPalaceHall']),
  ],
  mentions: ['elayne', 'maringil', 'meilan', 'berelain'],
};
