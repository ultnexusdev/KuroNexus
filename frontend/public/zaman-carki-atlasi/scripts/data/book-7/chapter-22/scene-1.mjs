export default {
  title: 'Küçük Fedakârlıklar',
  place: 'ebouDarWanderingWoman',
  summary: 'Elayne ve Nynaeve, handa Mat’ten yardım ister. Setalle Anan onlara bir tanışma teklif eder.',
  facts: {
    reanne: {
      name: 'Reanne Corly', aliases: ['Reanne'],
      bio: 'Setalle Anan’ın sözünü ettiği Ebou Dar’daki kadın çevresiyle bağlantılı biri.',
    },
  },
  locations: [
    ...['mat', 'elayne', 'nynaeve', 'setalle-anan'].map(id => [id, 'ebouDarWanderingWoman']),
    ...['aviendha', 'birgitte'].map(id => [id, 'ebouDar', 'reported',
      'Elayne, Carridin’i izlemeye gittiklerini söyler. Kesin konumları belirtilmez.']),
  ],
  mentions: ['reanne', 'jaichim-carridin', 'tylin', 'rand', 'morgase', 'lini-eltring'],
};
