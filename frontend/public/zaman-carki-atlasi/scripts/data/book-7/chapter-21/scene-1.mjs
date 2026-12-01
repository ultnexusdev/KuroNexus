export default {
  title: 'Swovan Gecesi',
  place: 'ebouDarTarasinPalace',
  summary: 'Swovan Gecesi’nde Mat ve Birgitte handa görüşür. Birgitte daha sonra Tarasin Sarayı’na döner.',
  facts: {},
  locations: [
    ...['mat', 'birgitte', 'olver'].map(id => [id, 'ebouDarWanderingWoman']),
    ...['birgitte', 'nynaeve', 'elayne', 'aviendha', 'thom', 'juilin-sandar'].map(id => [id, 'ebouDarTarasinPalace']),
    ['jaichim-carridin', 'ebouDarTarasinPalace', 'reported', 'Aynı gün öğleden sonra sarayı ziyaret ettiği aktarılır.'],
  ],
  mentions: ['tylin', 'beslan', 'nalesean', 'harnan', 'chel-vanin', 'moghedien', 'gaidal', 'artur', 'pedron-niall'],
};
