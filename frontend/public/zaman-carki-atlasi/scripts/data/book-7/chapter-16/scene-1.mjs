export default {
  title: 'Yanağa Bir Temas',
  place: 'ebouDarTarasinPalace',
  summary: 'Mat Tarasin Sarayı’na döner ve Kraliçe Tylin’le görüşür.',
  facts: {
    'sareitha-tomares': {
      name: 'Sareitha Tomares',
      aliases: ['Sareitha'],
      bio: 'Kahverengi Ajah mensubu, Ebou Dar’da Tarasin Sarayı’nda bulunan bir Aes Sedai.',
    },
  },
  locations: [
    ...['mat', 'joline', 'teslyn', 'adeleas', 'merilille', 'sareitha-tomares', 'tylin', 'beslan']
      .map(id => [id, 'ebouDarTarasinPalace']),
  ],
  mentions: ['elayne', 'nynaeve', 'vandene', 'jaichim-carridin'],
};
