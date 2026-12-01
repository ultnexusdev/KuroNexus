export default {
  title: 'Saraydan Bir Not',
  place: 'ebouDarTarasinEntrance',
  summary: 'Mat ve Elayne, Tarasin Sarayı’nın önünde Kandaşlarla birlikte yola çıkmak için hazırlanır.',
  facts: {
    nynaeve: {
      bio: 'Emond Meydanı’nın eski Hikmeti, Salidar’da Aes Sedai derecesine yükseltilmiş bir şifacı. Kesilmiş Tek Güç bağını onarabilir ve öfkelenmeden yönlendirebilir. Lan Mandragoran’la evlidir.',
    },
    lan: {
      bio: 'Malkier’in son kralı al’Akir ile kraliçesi el’Leanna’nın oğlu ve Yedi Kule’nin Lordu. Moiraine’in eski Muhafızı. Muhafız bağı Myrelle Berengari’dedir. Nynaeve al’Meara’yla evlidir. Aieller ona Aan’allein der.',
    },
  },
  locations: [
    ...['mat', 'elayne', 'reanne', 'sumeko', 'merilille', 'sareitha-tomares', 'vandene', 'adeleas',
      'careane-fransi', 'chel-vanin', 'nalesean', 'beslan', 'lan', 'nynaeve']
      .map(id => [id, 'ebouDarTarasinEntrance']),
    ...['thom', 'juilin-sandar', 'birgitte', 'aviendha'].map(id => [
      id, 'ebouDarChelsaineExterior', 'reported', 'Elayne, Carridin’in sarayını gözetlediklerini söyler.',
    ]),
  ],
  mentions: ['tylin', 'egwene', 'rand', 'moghedien'],
};
