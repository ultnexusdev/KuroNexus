export default {
  title: 'Bir Zafer Sabahı',
  place: 'murandyCumbarCamp',
  summary: 'Egwene ve yanındakiler Reisendrelle’yi geçer. Kafileden biri farklı bir yola ayrılır.',
  facts: {
    'nisao-dachen': {
      bio: 'Salidar’a katılan Sarı Ajah mensubu bir Aes Sedai. Zihnin Şifası üzerine çalışır.',
    },
  },
  locations: [
    ...['egwene', 'siuan', 'gareth-bryne', 'myrelle'].map(id => [id, 'murandyReisendrelleCrossing', 'approximate']),
    ['gareth-bryne', 'murandyCumbarCamp', 'reported', 'Gareth Bryne ordugâha geri gönderilir.'],
    ...['egwene', 'siuan', 'myrelle', 'nisao-dachen', 'lan', 'nuhel-dromand', 'nicola', 'areina']
      .map(id => [id, 'murandyLanCamp', 'approximate']),
    ['lan', 'ebouDarNorthernRoad', 'approximate',
      'Egwene onu Ebou Dar’ın birkaç günlük yol mesafesindeki kuzeyine geçirir. Şehre varışı bu bölümde görülmez.'],
    ...['egwene', 'siuan', 'myrelle', 'nisao-dachen'].map(id => [id, 'murandyCumbarCamp', 'approximate']),
    ['arangar', 'murandyCumbarCamp', 'approximate'],
  ],
  mentions: ['talmanes', 'mat', 'moiraine', 'nynaeve', 'tylin', 'sheriam', 'romanda', 'lelaine-akashi', 'delana',
    'cabriana-mecandes', 'alric', 'moghedien'],
};
