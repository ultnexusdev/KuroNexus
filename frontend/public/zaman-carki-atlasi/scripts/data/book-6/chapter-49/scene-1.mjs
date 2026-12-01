const visitingSisters = ['merana', 'faeldrin-harella', 'valinde-nathenos', 'demira-eriff', 'rafela-cindal',
  'seonid-traighan', 'masuri-sokawa'];
const travelers = ['rand', 'min', 'perrin', 'faile', 'loial', 'bain', 'chiad', 'gaul', 'sulin', 'nandera', 'jalani'];

export default {
  title: 'Sisler Aynası',
  place: 'cairhienSunPalaceQuarters',
  summary: 'Loial Caemlyn’e varır. Rand, Aes Sedai heyetiyle görüşmesinden sonra yanındakilerle Cairhien’e geçer.',
  facts: {
    merana: {
      bio: 'Caemlynli bir Aes Sedai ve deneyimli bir arabulucu. Beşinci Falme Antlaşması’nın görüşmelerini yürütmüştür. Salidar’ın Caemlyn heyetine Bera ile Kiruna gelene kadar başkanlık eder.',
    },
  },
  locations: [
    ...['rand', 'perrin', 'loial', 'min'].map(id => [id, 'caemlynPalaceCourtyard']),
    ...['rand', 'bael', 'melaine', 'reene-harfor', ...visitingSisters].map(id => [id, 'caemlynThroneRoom']),
    ['min', 'caemlynCrownOfRoses'],
    ...[...visitingSisters, 'bera-harkin', 'kiruna-nachiman', 'alanna', 'verin', 'berenicia-morsad',
      'kairen-stang'].map(id => [id, 'caemlynCrownOfRoses']),
    ...travelers.map(id => [id, 'cairhienSunPalaceQuarters']),
  ],
  mentions: ['lews-therin', 'covril', 'haman', 'erith', 'dannil-lewin', 'davram-bashere', 'deira',
    'saldaea-false-dragon', 'elayne'],
};
