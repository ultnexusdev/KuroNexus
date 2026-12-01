export default {
  title: 'Kapının Ötesinde',
  place: 'caemlynCrownOfRoses',
  summary: 'Sarayda Perrin, Faile’in ailesiyle tanışır. Demira bir saldırıdan sonra Gülden Taç Hanı’na getirilir.',
  facts: {
    'demira-eriff': {
      bio: 'Arad Domanlı bir Aes Sedai. Merana’nın Caemlyn heyetinde yer alır ve Karanlık Varlık’ın zindanının mühürleri üzerine araştırma yapar.',
    },
  },
  locations: [
    ['rand', 'caemlynPalace'],
    ['min', 'caemlynPalace'],
    ...['perrin', 'faile', 'davram-bashere', 'deira'].map(id => [id, 'caemlynBashereRooms']),
    ['demira-eriff', 'caemlynOriganGateArea'],
    ...['perrin', 'faile', 'sulin'].map(id => [id, 'caemlynAybaraRooms']),
    ['rand', 'randAfterCaemlynPalace', 'reported', 'Faile, Rand’ın saraydan ayrıldığını söyler.', { retainReport: true }],
    ...['min', 'demira-eriff', 'merana', 'berenicia-morsad', 'verin'].map(id => [id, 'caemlynCrownOfRoses']),
  ],
  mentions: ['mat', 'sammael', 'pelivar', 'lews-therin', 'bain', 'chiad'],
};
