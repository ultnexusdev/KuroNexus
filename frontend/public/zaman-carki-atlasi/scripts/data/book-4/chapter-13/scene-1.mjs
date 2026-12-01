export default {
  title: 'Söylentiler',
  place: 'stonePerrinRoom',
  summary: 'İki Nehir’den gelen söylentiler Mat ile Perrin’i Tear Taşı’nda bir araya getirir.',
  facts: {
    'bodewhin-cauthon': { name: 'Bodewhin Cauthon', aliases: ['Bode'], bio: 'İki Nehirli Cauthon ailesinden, Mat’in kız kardeşi.' },
    'eldrin-cauthon': { name: 'Eldrin Cauthon', bio: 'İki Nehirli Cauthon ailesinden, Mat’in kız kardeşi.' },
  },
  locations: [
    ['perrin', 'stonePerrinRoom'],
    ['mat', 'stoneCorridor'],
    ['berelain', 'stoneCorridor'],
  ],
  mentions: ['rand', 'logain', 'saldaea-false-dragon', 'abell', 'bodewhin-cauthon', 'eldrin-cauthon'],
};
