export default {
  title: 'Sınırboyları’nda Bir Deyiş',
  place: 'culainsHound',
  summary: 'Rand, Caemlyn’de saraydan Culain’in Köpeği Hanı’na gider. İki Nehir’den gelen kafileyi burada bulur.',
  facts: {
    'reene-harfor': {
      name: 'Reene Harfor', aliases: ['Harfor Hanım', 'Harfor'],
      bio: 'Caemlyn’deki kraliyet sarayının Başhizmetçisi.',
    },
    'halwin-norry': {
      name: 'Halwin Norry', aliases: ['Norry'],
      bio: 'Caemlyn’deki kraliyet sarayının başkâtibi.',
    },
    ellorien: { name: 'Leydi Ellorien', aliases: ['Ellorien'], bio: 'Andor’un Traemane Hanesi’nden nüfuzlu bir soylu ve Morgase’ın destekçilerinden biri.' },
    pelivar: { name: 'Lord Pelivar', aliases: ['Pelivar'], bio: 'Andor’un Coelan Hanesi’nden nüfuzlu bir soylu ve Morgase’ın destekçilerinden biri.' },
    alanna: {
      bio: 'Arafelli, Yeşil Ajah mensubu bir Aes Sedai. Ihvon onun Muhafızıdır, Owein ölmüştür. Caemlyn’de Rand’ı rızası olmadan Muhafız bağına bağlar.',
    },
    'bodewhin-cauthon': {
      bio: 'İki Nehirli Cauthon ailesinden, Mat’in kız kardeşi. Aes Sedai eğitimi için İki Nehir’den ayrılan kafilededir.',
    },
  },
  locations: [
    ...['rand', 'davram-bashere', 'bael', 'sulin', 'enaila', 'jalani'].map(id => [id, 'caemlynPalaceCorridors']),
    ['aviendha', 'caemlynPalaceCourtyard'],
    ...['rand', 'davram-bashere', 'bael', 'sulin', 'enaila', 'jalani', 'bodewhin-cauthon', 'tomas', 'ihvon']
      .map(id => [id, 'culainsHound']),
    ...['verin', 'alanna'].map(id => [id, 'culainsHoundDiningRoom']),
    ...['ellorien', 'pelivar'].map(id => [
      id, 'caemlynStreet', 'reported', 'Davram Bashere, bu soylunun Caemlyn’e geldiğini bildirir.',
      { retainReport: true },
    ]),
  ],
  mentions: [
    'reene-harfor', 'halwin-norry', 'saldaea-false-dragon', 'masema', 'dyelin', 'arymilla',
    'elaida', 'lews-therin', 'ilyena', 'elayne', 'min', 'perrin', 'faile', 'peddler', 'mat', 'egwene', 'nynaeve',
  ],
};
