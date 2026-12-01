export default {
  title: 'Mashiara',
  place: 'ebouDarRescueBoat',
  summary: 'Ebou Dar limanında Nynaeve ile Lan yeniden karşılaşır. Elayne, Aes Sedailerle Kandaşların evine döner.',
  facts: {
    nynaeve: {
      bio: 'Emond Meydanı’nın eski Hikmeti, Salidar’da Aes Sedai derecesine yükseltilmiş bir şifacı. Kesilmiş Tek Güç bağını onarabilir. Artık yönlendirmek için öfkelenmesi gerekmez.',
    },
    reanne: {
      bio: 'Ebou Dar’daki Kandaşların önderi ve İhtiyarlar’ın en kıdemlisi. Beyaz Kule’de eğitim görmüş, Kabuledilmiş sınamasını geçememiştir. 411 yaşındadır.',
    },
    sumeko: {
      bio: 'Ebou Dar’daki Kandaşların İhtiyarlarından biri. Tek Güç’le Şifa verme yeteneğiyle tanınır.',
    },
  },
  locations: [
    ...['nynaeve', 'lan'].map(id => [id, 'ebouDarRescueBoat']),
    ['aviendha', 'ebouDarChelsaineExterior', 'reported', 'Nynaeve, Aviendha’nın Carridin’i gözetlemeyi sürdürdüğünü belirtir.'],
    ...['elayne', 'merilille', 'vandene', 'adeleas', 'sareitha-tomares', 'careane-fransi', 'birgitte',
      'reanne', 'sumeko', 'mat'].map(id => [id, 'ebouDarReanneHouse']),
  ],
  mentions: ['nesta', 'tylin', 'myrelle', 'moghedien', 'jaichim-carridin', 'garenia', 'berowin', 'alise'],
};
