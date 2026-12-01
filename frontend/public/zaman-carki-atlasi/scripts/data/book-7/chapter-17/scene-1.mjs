export default {
  title: 'Mantığın Zaferi',
  place: 'ebouDarWanderingWoman',
  summary: 'Mat hana döner. Tarasin Sarayı’nda ve bir kuyumcunun evinde ayrı görüşmeler yapılır.',
  facts: {
    harnan: {
      name: 'Harnan',
      bio: 'Mat Cauthon’un Kızıl El Birliği’nde görev yapan ve ona Ebou Dar’da eşlik eden askerlerden biri.',
    },
    ispan: {
      name: 'Ispan',
      bio: 'Mavi Ajah mensubu olarak tanınan bir Kara Ajah Aes Sedaisi. Ebou Dar’da Moghedien’in emrinde Falion’la çalışır.',
    },
    falion: {
      bio: 'Beyaz Ajah mensubu olarak tanınan bir Kara Ajah Aes Sedaisi. Acemiyken kaçtığı Ebou Dar’a, Moghedien’in emriyle bir angreal deposu aramak için dönmüştür.',
    },
  },
  locations: [
    ...['mat', 'harnan', 'chel-vanin', 'olver', 'setalle-anan'].map(id => [id, 'ebouDarWanderingWoman']),
    ...['joline', 'teslyn'].map(id => [id, 'ebouDarTarasinPalace']),
    ...['falion', 'ispan'].map(id => [id, 'ebouDarGoldsmithHouse']),
  ],
  mentions: ['nalesean', 'thom', 'juilin-sandar', 'moghedien', 'temaile-kinderode', 'rianna-andomeran',
    'elayne', 'nynaeve', 'aviendha', 'elaida', 'merilille', 'jaichim-carridin'],
};
