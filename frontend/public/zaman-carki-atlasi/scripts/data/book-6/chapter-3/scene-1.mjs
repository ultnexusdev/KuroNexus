const students = ['eben-hopwil', 'fedwin-morr', 'damer-flinn', 'jur-grady'];

export default {
  title: 'Bir Kadının Gözleri',
  place: 'caemlynFarm',
  summary: 'Rand ve Mazrim Taim eğitim çiftliğine ulaşır. Rand bölümün sonunda oradan geçitle ayrılır.',
  facts: {
    'saldaea-false-dragon': {
      bio: 'Saldaea’da kendini Ejder ilan etmiş, saidin’i kullanabilen bir Sahte Ejder. Rand’ın çiftliğinde Tek Güç kullanabilecek erkekleri sınamak ve eğitmekle görevlidir.',
    },
    'eben-hopwil': { name: 'Eben Hopwil', aliases: ['Eben'], bio: 'Rand’ın çiftliğine Tek Güç eğitimi için gelen gönüllülerden biri.' },
    'fedwin-morr': { name: 'Fedwin Morr', aliases: ['Fedwin'], bio: 'Rand’ın çiftliğine Tek Güç eğitimi için gelen gönüllülerden biri.' },
    'damer-flinn': { name: 'Damer Flinn', aliases: ['Flinn', 'Damer'], bio: 'Mazrim Taim’in saidin’i kullanmayı öğrenebileceğini belirlediği ilk gönüllü.' },
    'jur-grady': { name: 'Jur Grady', aliases: ['Grady'], bio: 'Sora Grady’nin eşi ve Rand’ın çiftliğinde Tek Güç eğitimi almak isteyen gönüllülerden biri.' },
    'sora-grady': { name: 'Sora Grady', aliases: ['Sora'], bio: 'Jur Grady’nin eşi. Çocuğuyla birlikte eğitim çiftliğindedir.' },
    liah: { name: 'Liah', bio: 'Rand’ın yakınındaki Aiel korumasında yer alan bir Mızrağın Kızı.' },
  },
  locations: [
    ['aviendha', 'caemlynPalaceCourtyard'],
    ...['rand', 'saldaea-false-dragon', 'enaila', 'sulin', 'somara', 'jalani', 'liah', ...students, 'sora-grady']
      .map(id => [id, 'caemlynFarm']),
  ],
  mentions: ['lews-therin', 'tam', 'kari', 'weiramon', 'davram-bashere'],
};
