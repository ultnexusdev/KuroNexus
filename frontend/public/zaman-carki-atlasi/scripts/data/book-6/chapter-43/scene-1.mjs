export default {
  title: 'Gülden Taç',
  place: 'caemlynCrownOfRoses',
  summary: 'Salidar heyeti Rand’ı sarayda ziyaret eder. Gülden Taç Hanı’na dönünce görüşmeyi değerlendirir.',
  facts: {
    merana: {
      bio: 'Caemlynli bir Aes Sedai, deneyimli bir arabulucu ve Salidar’ın Rand’a gönderdiği heyetin başkanı. Arad Doman ile Tarabon arasındaki Beşinci Falme Antlaşması’nın görüşmelerini yürütmüştür.',
    },
  },
  locations: [
    ['rand', 'caemlynPalace'],
    ...['min', 'merana', 'seonid-traighan', 'masuri-sokawa'].map(id => [id, 'caemlynPalace']),
    ...['min', 'merana', 'seonid-traighan', 'masuri-sokawa', 'alanna', 'verin'].map(id => [id, 'caemlynCrownOfRoses']),
    ...['dyelin', 'kairen-stang', 'luan', 'rafela-cindal', 'ellorien', 'demira-eriff'].map(id => [id, 'caemlyn']),
  ],
  mentions: ['elaida', 'elayne', 'owein'],
};
