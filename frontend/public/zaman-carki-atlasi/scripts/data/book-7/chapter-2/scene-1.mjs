export default {
  title: 'Kasap Avlusu',
  place: 'dumaiWellsCamp',
  summary: 'Perrin kuyulara döner. Rand, esirlerin gözetimi ve Cairhien’e dönüş için karar verir.',
  facts: {
    dashiva: {
      name: 'Corlan Dashiva', aliases: ['Dashiva'],
      bio: 'Kara Tepeler çevresindeki bir çiftlikten gelen, Siyah Kule’de yetişmiş bir Asha’man. Rand’ın yanında kalmak üzere seçilir.',
    },
    gedwyn: {
      name: 'Charl Gedwyn', aliases: ['Gedwyn'],
      bio: 'Siyah Kule’nin tam rütbeli Asha’man’larından biri ve Mazrim Taim’in emrinde görev yapan bir subay.',
    },
    'saldaea-false-dragon': {
      aliases: ['Taim', 'Saldaea’daki Sahte Ejder', 'M’Hael'],
      bio: 'Saldaea’da kendini Ejder ilan etmiş, saidin’i kullanabilen bir Sahte Ejder. Siyah Kule’deki yönlendiricileri eğitir. Asha’man’lar ona Kadim Lisan’da önder anlamına gelen M’Hael der.',
    },
  },
  locations: [
    ...['perrin', 'rand', 'min', 'aram', 'loial', 'dobraine', 'havien-nurelle', 'nandera', 'sulin', 'rhuarc',
      'gaul', 'amys', 'sorilea', 'kiruna-nachiman', 'bera-harkin', 'verin', 'alanna', 'merana', 'jondyn-barran',
      'dannil-lewin', 'ban-al-seen', 'dashiva', 'saldaea-false-dragon', 'gedwyn', 'kisman', 'rochaid', 'torval']
      .map(id => [id, 'dumaiWellsCamp']),
  ],
  mentions: ['galina', 'faile'],
};
