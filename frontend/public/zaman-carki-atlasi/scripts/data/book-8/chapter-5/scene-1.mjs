export default {
  title: 'Kopan Fırtına',
  place: 'kinFarmHill',
  summary: 'On üç kadın Kandaş çiftliğinin yakınındaki tepede Rüzgârlar Çanağı’nı kullanır.',
  facts: {
    'caire-din-gelyn': {
      name: 'Caire din Gelyn Koşan Dalga', aliases: ['Caire', 'Caire din Gelyn Running Wave'],
      bio: 'Deniz Halkı’nın hava bilgisi ve Rüzgârlar Çanağı üzerine çalışmış bir Rüzgârbulanı. Çanağı kullanan halkanın yöneticisidir.',
    },
    'tebreille-din-gelyn': {
      name: 'Tebreille din Gelyn Güney Rüzgârı', aliases: ['Tebreille', 'Tebreille din Gelyn South Wind'],
      bio: 'Deniz Halkı’ndan bir Rüzgârbulan ve Rüzgârlar Çanağı’nı kullanan halkanın üyelerinden biri.',
    },
    talaan: { name: 'Talaan din Gelyn', aliases: ['Talaan'] },
  },
  locations: [
    ...['elayne', 'nynaeve', 'aviendha', 'reanne', 'kirstian', 'garenia', 'talaan', 'caire-din-gelyn',
      'tebreille-din-gelyn', 'sareitha-tomares'].map(id => [id, 'kinFarmHill', 'approximate']),
  ],
  mentions: ['mat', 'tylin', 'thom', 'olver', 'chel-vanin'],
};
