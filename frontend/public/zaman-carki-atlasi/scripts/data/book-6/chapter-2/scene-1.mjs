export default {
  title: 'Yeni Gelen',
  place: 'caemlynPalaceCourtyard',
  summary: 'Mazrim Taim Caemlyn sarayında Rand ile görüşür. Çiftliğe gitme kararı bu bölümün sonundadır.',
  facts: {
    'saldaea-false-dragon': {
      bio: 'Saldaea’da kendini Ejder ilan etmiş, Tek Güç kullanabilen bir Sahte Ejder. Esaretten kaçtıktan sonra Yenidendoğan Ejder’in otoritesini kabul eder.',
    },
    ishamael: {
      aliases: ['Ba’alzamon', 'Baalzamon'],
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Rand’ın Ba’alzamon adıyla tanıdığı, düşlerinde gözleri ve ağzı alevli görünen kişi.',
    },
  },
  redirects: { baalzamon: 'ishamael' },
  locations: [
    ...['rand', 'saldaea-false-dragon', 'davram-bashere', 'arymilla', 'naean', 'sulin', 'jalani']
      .map(id => [id, 'caemlynPalaceCourtyard']),
  ],
  mentions: ['tenobia', 'lews-therin', 'sammael', 'demandred', 'ishamael', 'dark', 'semirhage', 'graendal', 'mesaana', 'logain', 'aviendha'],
};
