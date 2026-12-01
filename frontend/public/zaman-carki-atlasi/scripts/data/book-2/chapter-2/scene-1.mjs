export default {
  title: 'Karşılama',
  place: 'falDaraStables',
  summary: 'Rand, Amyrlin için düzenlenen karşılamanın arasından geçip atını almaya gider. Ahırlardaki görevli çıkışların kapalı olduğunu söyler.',
  facts: {
    elansu: { name: 'Elansu', aliases: ['Shatayan'], bio: 'Fal Dara kalesinin ev işlerinden sorumlu görevli. Unvanı shatayan.' },
    amalisa: { name: 'Leydi Amalisa', aliases: ['Amalisa'], bio: 'Fal Dara’nın Shienarlı leydilerinden biri.' },
    ronan: { name: 'Ronan', aliases: ['Shambayan'], bio: 'Fal Dara kalesinin idarecisi.' },
    tema: { name: 'Tema', bio: 'Fal Dara’nın kuzey ahırlarında çalışan seyis.' },
    'alwyn-al-van': { name: 'Alwyn al’Van', aliases: ['Alwyn'], bio: 'Emond Meydanı’nın ayakkabı ustası.' },
  },
  locations: [
    ['rand', 'falDaraStables'], ['tema', 'falDaraStables'],
    ['elansu', 'falDaraGuestRooms'], ['agelmar', 'falDaraCourtyard'], ['ronan', 'falDaraCourtyard']
  ],
  mentions: ['moiraine', 'mat', 'perrin', 'amalisa', 'alwyn-al-van'],
};
