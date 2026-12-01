export default {
  title: 'Eski Bir Pipo',
  place: 'lugardStornCamp',
  summary: 'Gareth Bryne, Lugard’da aldığı haberlerin ardından şehir dışındaki kampına döner.',
  facts: {
    'joni-shagrin': {
      name: 'Joni Shagrin',
      aliases: ['Joni'],
      bio: 'Kraliçenin Askerleri’nin eski baş sancaktarı ve Gareth Bryne’ın yanında görev yapan kıdemli bir asker.',
    },
    'barim-halle': {
      name: 'Barim Halle',
      aliases: ['Barim'],
      bio: 'Gareth Bryne’ın yanında görev yapan eski bir Andor askeri.',
    },
  },
  locations: [
    ...['gareth-bryne', 'joni-shagrin', 'barim-halle'].map(id => [id, 'lugardWagonSeat']),
    ...['gareth-bryne', 'joni-shagrin', 'barim-halle'].map(id => [id, 'lugardStornCamp', 'approximate']),
    ...['siuan', 'min', 'leane', 'logain'].map(id => [
      id, 'lugardJehannahRoad', 'reported', 'Joni, grubun Jehannah Yolu üzerinden batıya çıktığının kendisine söylendiğini aktarır.',
    ]),
  ],
  mentions: ['gaebril', 'morgase', 'elaida', 'pedron-niall'],
};
