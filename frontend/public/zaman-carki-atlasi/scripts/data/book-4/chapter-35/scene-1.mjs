const ship = ['elayne', 'nynaeve', 'thom', 'juilin-sandar', 'jorin', 'coine'];

export default {
  title: 'Keskin Dersler',
  place: 'chaendaerSweatTent',
  summary: 'Egwene, düşte Elayne ile haberleşir. Fiziksel olarak Chaendaer’deki Bilgelerin kampındadır.',
  facts: {
    rand: {
      aliases: ['Rand', 'Rand al’Thor', 'Yenidendoğan Ejder', 'Yeniden Doğan Ejder', 'Dragon Reborn', 'Gölgekatili', 'Gölge Katili', 'Shadowkiller', 'Şafakla Gelen', 'He Who Comes With the Dawn', 'Car’a’carn', 'Coramoor'],
      bio: 'Tam al’Thor’un büyüttüğü Yenidendoğan Ejder, Shaiel ile Janduin’in oğludur. Saidin’i yönlendirir. Kurtlar ona Gölgekatili der, Aieller onu Şafakla Gelen ve Car’a’carn olarak tanır. Coine onun Deniz Halkı’nın beklediği Coramoor olduğunu düşünür.',
    },
  },
  locations: [
    ...['egwene', 'amys', 'moiraine', 'aviendha', 'bair', 'melaine', 'seana'].map(id => [id, 'chaendaerSweatTent']),
    ...ship.map(id => [
      id, 'wavedancerEnRouteToTanchico', 'reported',
      'Elayne, geminin Tanchico’ya iki üç günlük mesafede olduğunu aktarır. Denizdeki kesin yer belirtilmez.',
      { retainReport: true },
    ]),
  ],
  mentions: ['rand', 'mat', 'rhuarc', 'shaiel', 'janduin'],
};
