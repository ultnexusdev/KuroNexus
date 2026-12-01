export default {
  title: 'Şafakla Gelen',
  place: 'chaendaerWiseCamp',
  summary: 'Chaendaer’de buluşan grup Rhuidean’dan dönenleri karşılar. Bilgeler Aiel kehanetini ve Rand’ın ailesini anlatır.',
  facts: {
    rand: {
      aliases: ['Rand', 'Rand al’Thor', 'Yenidendoğan Ejder', 'Yeniden Doğan Ejder', 'Dragon Reborn', 'Gölgekatili', 'Gölge Katili', 'Shadowkiller', 'Şafakla Gelen', 'He Who Comes With the Dawn', 'Car’a’carn'],
      bio: 'Tam al’Thor’un büyüttüğü Yenidendoğan Ejder, Shaiel ile Janduin’in oğludur. Saidin’i yönlendirir. Kurtlar ona Gölgekatili der, Aieller onu Şafakla Gelen ve Car’a’carn olarak tanır.',
    },
    shaiel: { name: 'Shaiel', kind: 'history', bio: 'Aiel kökenli olmayan, Taardad Aiellerinin Chumai boyuna kabul edilmiş bir Mızrağın Kızı ve Rand’ın annesi.' },
    janduin: { name: 'Janduin', kind: 'history', bio: 'Taardad Aiellerinin eski klan şefi ve Rand’ın babası. Aiel Savaşı’na katılan klanlara önderlik etmiştir.' },
    laman: { name: 'Laman Damodred', aliases: ['Laman', 'Kral Laman'], bio: 'Cairhien’in eski kralı ve Moiraine’in amcası. Avendoraldera’yı kestirmesi Aiel Savaşı’na yol açtı.' },
  },
  locations: [
    ...['rand', 'mat', 'egwene', 'amys', 'bair', 'melaine', 'seana', 'lan', 'rhuarc', 'aviendha', 'moiraine'].map(id => [id, 'chaendaerWiseCamp']),
    ['heirn', 'chaendaerTaardadCamp'],
    ['couladin', 'chaendaerShaidoCamp'],
  ],
  mentions: ['muradin', 'laman', 'gitara-moroso', 'shaiel', 'janduin', 'sheriam'],
};
