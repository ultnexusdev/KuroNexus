export default {
  title: 'Güvenin Rengi',
  place: 'salidar',
  summary: 'Mat ve yol arkadaşları Salidar’dan Ebou Dar’a doğru yola çıkar. Egwene, Salidar’daki grubun hareket hazırlığını yönetir.',
  facts: {
    arangar: {
      bio: 'Gölge’ye yeni bir bedenle dönmüş, Salidar’da Halima Saranov adını kullanan kişi. Delana’nın sekreteridir.',
    },
  },
  locations: [
    ...['mat', 'chel-vanin', 'olver'].map(id => [id, 'salidarStables']),
    ...['arangar', 'delana', 'myrelle', 'siuan', 'leane', 'birgitte'].map(id => [id, 'salidar']),
    ...['egwene', 'elayne', 'nynaeve', 'aviendha', 'mat'].map(id => [id, 'salidarAmyrlinStudy']),
    ...['mat', 'elayne', 'nynaeve', 'aviendha', 'thom', 'juilin-sandar', 'adeleas', 'vandene', 'jaem-warder',
      'nalesean', 'olver', 'chel-vanin', 'talmanes', 'egwene', 'sheriam', 'romanda', 'lelaine-akashi'].map(id => [id, 'salidar']),
    ...['mat', 'elayne', 'nynaeve', 'aviendha', 'thom', 'juilin-sandar', 'adeleas', 'vandene', 'jaem-warder',
      'nalesean', 'olver', 'chel-vanin'].map(id => [id, 'altaraEbouDarRoute', 'approximate']),
  ],
  mentions: ['gareth-bryne', 'aludra'],
};
