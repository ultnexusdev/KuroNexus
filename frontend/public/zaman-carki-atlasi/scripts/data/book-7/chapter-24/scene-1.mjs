export default {
  title: 'Kandaş',
  place: 'ebouDarWeaverStreet',
  summary: 'Reanne ve yanındakiler evde haber alır. Elayne ve Nynaeve dışarıda yollarına devam eder.',
  facts: {
    reanne: {
      bio: 'Ebou Dar’daki Kandaşların önderi. Beyaz Kule’de eğitim görmüş, Kabuledilmiş sınamasını geçememiştir.',
    },
    sumeko: {
      name: 'Sumeko',
      bio: 'Kandaşlar arasında Tek Güç’le Şifa verme yeteneğiyle tanınan bir kadın.',
    },
  },
  locations: [
    ...['reanne', 'garenia'].map(id => [id, 'ebouDarReanneHouse']),
    ...['elayne', 'nynaeve'].map(id => [id, 'ebouDarWeaverStreet']),
  ],
  mentions: ['setalle-anan', 'alise', 'sumeko', 'logain', 'takima', 'joline', 'teslyn'],
};
