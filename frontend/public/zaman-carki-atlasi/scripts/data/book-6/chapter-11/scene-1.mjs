const recruits = ['jur-grady', 'damer-flinn', 'eben-hopwil', 'fedwin-morr', 'jonan-adley'];

export default {
  title: 'Dersler ve Öğretmenler',
  place: 'caemlynFarm',
  summary: 'Verin ve Alanna handa kalır. Rand saray üzerinden eğitim çiftliğine döner.',
  facts: {
    'jonan-adley': {
      name: 'Jonan Adley', aliases: ['Jonan', 'Adley'],
      bio: 'Mazrim Taim’in Caemlyn yakınındaki çiftlikte eğittiği yeni gönüllülerden biri.',
    },
    'henre-haslin': {
      name: 'Henre Haslin', aliases: ['Haslin'],
      bio: 'Andor Kraliçesi’nin Muhafızlarının eski kılıç ustası. Rand’ın çiftliğinde kılıç eğitimi vermiştir.',
    },
  },
  locations: [
    ...['bodewhin-cauthon', 'tomas', 'ihvon'].map(id => [id, 'culainsHound']),
    ...['verin', 'alanna'].map(id => [id, 'culainsHoundDiningRoom']),
    ['rand', 'caemlynPalace'],
    ...['rand', 'saldaea-false-dragon', 'sora-grady', ...recruits].map(id => [id, 'caemlynFarm']),
  ],
  mentions: ['siuan', 'moiraine', 'mat', 'owein', 'faile', 'perrin', 'lews-therin', 'henre-haslin', 'rahvin', 'davram-bashere'],
};
