export default {
  title: 'Kokunun Peşinde',
  place: 'greatTreeInn',
  summary: 'Cairhien’deki grup yangından sonra Büyük Ağaç Hanı’na taşınır. Hurin, kayıp eşyaları alanların izini sürer.',
  facts: {
    rand: { aliases: ['Rand', 'Rand al’Thor', 'Yenidendoğan Ejder', 'Yeniden Doğan Ejder', 'Dragon Reborn', 'Gölgekatili', 'Gölge Katili', 'Shadowkiller'], bio: 'Tam al’Thor’un büyüttüğü İki Nehirli genç ve Yenidendoğan Ejder. Kurtlar onu Gölgekatili adıyla tanır.' },
    tiedra: { name: 'Tiedra', bio: 'Cairhien’deki Büyük Ağaç Hanı’nın sahibi.' },
  },
  locations: [
    ...['rand', 'mat', 'perrin', 'loial', 'hurin', 'ingtar', 'verin', 'tiedra'].map(id => [id, 'greatTreeInn']),
    ...['uno', 'ragan', 'masema'].map(id => [id, 'cairhienForegate']),
    ['cuale', 'dragonwallInnStreet'],
  ],
  mentions: ['selene', 'moiraine', 'barthanes', 'galldrian', 'jain', 'siuan', 'elaida', 'logain'],
};
