export default {
  title: 'Dokuz Atlık Takım',
  place: 'lugardNineHorseHitch',
  summary: 'Siuan, Min, Leane ve Logain Lugard’a varır. Siuan kentte Mavi Ajah’ın bir muhbiriyle görüşür.',
  facts: {
    'duranda-tharne': {
      name: 'Duranda Tharne',
      aliases: ['Duranda', 'Tharne Hanım'],
      bio: 'Lugardlı bir hancı ve Mavi Ajah’ın haber ağına bağlı bir muhbir.',
    },
    'deane-aryman': {
      name: 'Deane Aryman',
      aliases: ['Deane'],
      kind: 'history',
      bio: 'Salidar doğumlu bir Mavi Ajah Aes Sedaisi. Bonwhin’den sonra Amyrlin olan ve bölünmenin eşiğindeki Beyaz Kule’yi toparlayan tarihî isim.',
    },
  },
  locations: [
    ['siuan', 'lugardTharneInn'],
    ['duranda-tharne', 'lugardTharneInn'],
    ...['siuan', 'min', 'leane', 'logain'].map(id => [id, 'lugardNineHorseHitch']),
  ],
  mentions: ['elaida', 'bonwhin', 'deane-aryman', 'rand'],
};
