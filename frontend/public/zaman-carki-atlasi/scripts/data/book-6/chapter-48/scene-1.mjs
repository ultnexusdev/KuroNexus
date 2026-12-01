export default {
  title: 'Hançere Yaslanmak',
  place: 'ebouDarTarasinPalace',
  summary: 'Nynaeve ve Elayne Tarasin Sarayı’nda Kraliçe Tylin’in huzuruna çıkar.',
  facts: {
    tylin: {
      bio: 'Mitsobar Hanesi’nden Altara Kraliçesi ve Beslan’ın annesi. Rüzgârlar Tahtı’nda Ebou Dar’dan hüküm sürer.',
    },
    beslan: {
      name: 'Beslan Mitsobar',
      aliases: ['Beslan'],
      bio: 'Altara Kraliçesi Tylin’in oğlu ve Rüzgârlar Tahtı için annesinin desteklediği varis.',
    },
    joline: {
      bio: 'Yeşil Ajah mensubu bir Aes Sedai. Elaida’nın Ebou Dar’a gönderdiği Beyaz Kule heyetinde yer alır.',
    },
    teslyn: {
      bio: 'Kırmızı Ajah mensubu bir Aes Sedai. Elaida’nın Ebou Dar’a gönderdiği Beyaz Kule heyetinde yer alır.',
    },
  },
  locations: [
    ...['nynaeve', 'elayne', 'birgitte', 'aviendha', 'thom', 'juilin-sandar', 'adeleas', 'vandene', 'merilille',
      'tylin', 'jaichim-carridin', 'beslan'].map(id => [id, 'ebouDarTarasinPalace']),
    ...['joline', 'teslyn'].map(id => [id, 'ebouDar', 'reported',
      'Tylin, Beyaz Kule’nin onları Ebou Dar’a elçi olarak gönderdiğini söyler.', { retainReport: true }]),
  ],
  mentions: ['mat', 'gareth-bryne', 'pedron-niall'],
};
