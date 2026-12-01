export default {
  title: 'Gecenin İçinde Bir Kahraman',
  place: 'goodQueenStable',
  summary: 'Mat ve Thom Aringill’e ulaşır ve İyi Kraliçe Hanı’nın ahırında kalır.',
  facts: {
    'jeral-florry': { name: 'Jeral Florry', aliases: ['Florry'], bio: 'Aringill’deki İyi Kraliçe Hanı’nın işletmecisi.' },
    barran: { aliases: ['Barran', 'Mistress Barran', 'Doral Barran'] },
    aludra: { bio: 'Havai fişek yapımındaki ustalığıyla tanınan eski bir Havai Fişekçiler Loncası üyesi. Cairhien’deki Lonca binasını yönetmişti.' },
  },
  locations: [
    ['huan-mallia', 'aringillDock'],
    ['jeral-florry', 'goodQueenInn'],
    ...['mat', 'thom', 'aludra', 'tammuz'].map(id => [id, 'goodQueenStable']),
  ],
  mentions: ['elayne', 'galldrian', 'bran', 'barran', 'abell'],
};
