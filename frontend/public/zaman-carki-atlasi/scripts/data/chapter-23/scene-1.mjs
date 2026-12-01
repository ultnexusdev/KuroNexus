export default {
  title: 'Kurtkardeş',
  place: 'elyasWoods',
  summary: 'Perrin ve Egwene, ormanda Elyas Machera ve dört kurtla karşılaşıyor.',
  facts: {
    perrin: { bio: 'İki Nehirli demirci çırağı, Rand ve Mat’in çocukluk arkadaşı. Kurtlarla zihin yoluyla iletişim kurabilir.' },
    elyas: { name: 'Elyas Machera', aliases: ['Elyas'], bio: 'Kurtlarla yaşayan ve onlarla zihin yoluyla iletişim kurabilen bir adam.' },
    dapple: { name: 'Dapple', bio: 'Elyas’la bağlantı kuran kurt sürüsünün önderi.' },
    hopper: { name: 'Hopper', bio: 'Elyas’ın sürüsünden, Perrin’le zihin yoluyla iletişim kuran bir kurt.' }
  },
  locations: [
    ['perrin', 'elyasWoods', 'approximate'], ['egwene', 'elyasWoods', 'approximate'], ['elyas', 'elyasWoods', 'approximate'], ['dapple', 'elyasWoods', 'approximate'], ['hopper', 'elyasWoods', 'approximate']
  ],
  mentions: ['baalzamon'],
};
