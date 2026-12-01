const retreatWest = [
  'faile', 'gaul', 'bain', 'chiad', 'tam', 'abell', 'alsbet', 'haral',
  'natti-cauthon', 'bodewhin-cauthon', 'eldrin-cauthon',
];
const rideSouth = ['perrin', 'ban-al-seen', 'dannil-lewin', 'wil-al-seen'];

export default {
  title: 'Desen’de Yeni Bir Örgü',
  place: 'watchHillSouthRoad',
  summary: 'Gözlem Tepesi yakınında esirler kurtarılır. Gruptan bir kısmı batıya çekilir, Perrin ve yanındakiler Kuzey Yolu’ndan güneye sürer.',
  facts: {
    'lord-luc': {
      aliases: ['Chiendelna’lı Lord Luc'],
      bio: 'Kendini Chiendelna Hanesi’nden bir Murandylı olarak tanıtan Valere Borusu Avcısı. İki Nehir köylerinin savunmasını örgütleyen kişilerden biridir.',
    },
    'ban-al-seen': { name: 'Ban al’Seen', aliases: ['Ban'], bio: 'Jac al’Seen’in oğlu ve Wil’in kuzeni. Perrin’in İki Nehirli gönüllü birliklerinden birine önderlik eder.' },
    'dannil-lewin': { name: 'Dannil Lewin', aliases: ['Dannil'], bio: 'İki Nehirli bir okçu. Perrin’in gönüllü birliklerinden birine önderlik eder.' },
    'wil-al-seen': { name: 'Wil al’Seen', aliases: ['Wil'], bio: 'Deven Ride’lı bir İki Nehirli ve Ban’ın kuzeni. Perrin’in topladığı gönüllü okçulardan biridir.' },
  },
  locations: [
    ...['lord-luc', 'jac-al-seen', 'flann-lewin'].map(id => [id, 'jacFarm', 'approximate']),
    ...['verin', 'tomas'].map(id => [id, 'watchHillThicket', 'approximate']),
    ...retreatWest.map(id => [
      id, 'watchHillWestRetreat', 'approximate', 'Saklanma yerine doğru yola çıktı. Bölüm sonunda varış gösterilmez.',
    ]),
    ...rideSouth.map(id => [id, 'watchHillSouthRoad', 'approximate']),
  ],
  mentions: ['rand', 'alanna', 'uno'],
};
