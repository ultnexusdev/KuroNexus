export default {
  title: 'Gezgin Kadın',
  place: 'ebouDarWanderingWoman',
  summary: 'Yolcular Ebou Dar’a ulaşır. Grup Tarasin Sarayı ile Gezgin Kadın Hanı arasında ayrılır.',
  facts: {
    'setalle-anan': {
      name: 'Setalle Anan',
      aliases: ['Setalle'],
      bio: 'Ebou Dar’da, Tarasin Sarayı’nın karşısındaki Gezgin Kadın Hanı’nı işleten hancı.',
    },
    tylin: {
      name: 'Kraliçe Tylin Quintara',
      aliases: ['Tylin'],
      bio: 'Mitsobar Hanesi’nden Altara Kraliçesi. Ebou Dar’daki Tarasin Sarayı’nda Rüzgârlar Tahtı’nda oturur.',
    },
  },
  locations: [
    ...['elayne', 'nynaeve', 'aviendha', 'birgitte', 'adeleas', 'vandene', 'jaem-warder', 'thom', 'juilin-sandar']
      .map(id => [id, 'ebouDarTarasinPalace']),
    ...['mat', 'nalesean', 'olver', 'chel-vanin', 'setalle-anan'].map(id => [id, 'ebouDarWanderingWoman']),
  ],
  mentions: ['tylin'],
};
