export default {
  title: 'Altın Şafak Tepesi',
  place: 'cairhienGoldenDawnHill',
  summary: 'Rand’ın kafilesi Cairhien’in kuzeydoğusuna geçer. Şehirden gelen haber, grubu saraya yöneltir.',
  facts: {
    colavaere: {
      bio: 'Cairhien’in Saighan Hanesi’nden nüfuzlu bir soylu. Rand’ın yokluğunda Güneş Tahtı’na çıktığı bildirilir.',
    },
  },
  locations: [
    ...['rand', 'perrin', 'min', 'loial', 'aram', 'dobraine', 'havien-nurelle', 'rhuarc', 'gaul', 'nandera',
      'sulin', 'amys', 'sorilea', 'edarra', 'dashiva', 'damer-flinn', 'jur-grady', 'jahar-narishma', 'ban-al-seen', 'dannil-lewin',
      'kiruna-nachiman', 'bera-harkin', 'alanna', 'verin', 'merana', 'faeldrin-harella', 'masuri-sokawa',
      'rafela-cindal', 'seonid-traighan', 'nesune', 'erian', 'katerine', 'coiren', 'sarene-nemdahl', 'elza-penfell', 'beldeine']
      .map(id => [id, 'cairhienGoldenDawnHill', 'approximate']),
    ['colavaere', 'cairhienSunPalaceHall', 'reported', 'Cairhien’den gelen haber, Colavaere’in kentte taç giydiğini söyler.',
      { retainReport: true }],
  ],
  mentions: ['faile', 'bain', 'chiad', 'berelain', 'caraline-damodred', 'toram-riatin', 'darlin', 'timolan', 'elayne'],
};
