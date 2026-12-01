export default {
  title: 'Akşam Yemeğin için Çal',
  place: 'fourKings',
  summary: 'Rand ve Mat, Caemlyn’e uzanan yolda çiftliklere ve hanlara uğrayıp Dört Kral’a varıyor.',
  facts: {
    'master-grinwell': { name: 'Grinwell Usta', aliases: ['Master Grinwell'], bio: 'Caemlyn Yolu üzerindeki Grinwell çiftliğinin sahibi ve Else’in babası.' },
    'mistress-grinwell': { name: 'Bayan Grinwell', aliases: ['Mistress Grinwell'], bio: 'Grinwell çiftliğinde yaşayan çiftçi ve Else’in annesi.' },
    else: { name: 'Else Grinwell', aliases: ['Else'], bio: 'Caemlyn Yolu yakınındaki çiftlikte yaşayan Grinwell ailesinin en büyük kızı.' },
    'eazil-forney': { name: 'Eazil Forney', aliases: ['Forney'], bio: 'Caemlyn Yolu’nda arabayla yolculuk eden bir köylü.' },
    tarwin: { name: 'Tarwin', kind: 'lore', bio: 'İki Nehir’de de anlatılan eski öykülerin kahramanlarından biri.' },
    aynora: { name: 'Bayan Aynora', aliases: ['Mistress Aynora'], kind: 'lore', bio: 'Bir halk şarkısındaki horozun sahibi.' },
    'darling-sara': { name: 'Sara', aliases: ['Darling Sara'], kind: 'lore', bio: 'Bir halk ezgisine adını veren kişi.' },
  },
  locations: [
    ['rand', 'fourKings'], ['mat', 'fourKings'],
    ['master-grinwell', 'grinwellFarm', 'approximate'], ['mistress-grinwell', 'grinwellFarm', 'approximate'],
    ['else', 'grinwellFarm', 'approximate'], ['eazil-forney', 'arien', 'approximate', 'Rand ve Mat’i Arien’den çıkarken götürüyor.'],
  ],
  mentions: ['thom', 'tarwin', 'aynora', 'darling-sara'],
};
