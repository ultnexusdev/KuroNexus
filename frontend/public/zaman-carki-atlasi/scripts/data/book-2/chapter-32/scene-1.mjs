export default {
  title: 'Tehlikeli Sözler',
  place: 'barthanesManor',
  summary: 'Grup Barthanes’in davetine gider. Mat ile Hurin, konakta boru ve hançerin izini arar.',
  facts: {
    ashin: { name: 'Ashin', bio: 'Barthanes’in konağında konukları karşılayan görevli.' },
    'alaine-chuliandred': { name: 'Alaine Chuliandred', aliases: ['Alaine'], bio: 'Chuliandred Hanesi’ne mensup Cairhienli soylu.' },
    'belevaere-osiellin': { name: 'Belevaere Osiellin', aliases: ['Belevaere'], bio: 'Osiellin Hanesi’ne mensup Cairhienli soylu.' },
    'breane-taborwin': { name: 'Breane Taborwin', aliases: ['Breane'], bio: 'Taborwin Hanesi’ne mensup Cairhienli soylu.' },
  },
  locations: [
    ...['rand', 'mat', 'hurin', 'loial', 'ingtar', 'verin', 'uno', 'barthanes', 'thom', 'ashin',
      'alaine-chuliandred', 'belevaere-osiellin', 'breane-taborwin'].map(id => [id, 'barthanesManor']),
    ['perrin', 'greatTreeInn'],
  ],
  mentions: ['galldrian'],
};
