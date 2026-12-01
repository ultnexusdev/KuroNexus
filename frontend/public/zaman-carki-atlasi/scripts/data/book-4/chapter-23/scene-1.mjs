const wiseOnes = ['amys', 'bair', 'seana', 'melaine'];

export default {
  title: 'Taş’ın Ötesinde',
  place: 'chaendaerWiseCamp',
  summary: 'Grup Chaendaer’e ulaşır. Bilgelerle görüştükten sonra yolcuların bir kısmı Rhuidean’a doğru yamaçtan iner.',
  facts: {
    rand: { bio: 'Tam al’Thor’un büyüttüğü Yenidendoğan Ejder. Babası Aiel, annesi Aiel değildir. Saidin’i yönlendirebilir ve kurtlar onu Gölgekatili diye tanır.' },
    lan: {
      aliases: ['Lan', 'Andra', 'al’Lan Mandragoran', 'Yedi Kule’nin Lordu', 'Dai Shan', 'Aan’allein'],
      bio: 'Moiraine’in Muhafızı ve Yedi Kule’nin Lordu. Malkier’in son kralı al’Akir ile kraliçesi el’Leanna’nın oğludur. Aieller ona Aan’allein der.',
    },
    aviendha: { bio: 'Taardad Aiellerinin Dokuz Vadi boyundan eski bir Mızrağın Kızı. Tek Güç kullanabilir ve Bilge olmak üzere eğitim alır.' },
    amys: { bio: 'Taardad Aiellerinin Dokuz Vadi boyundan bir Bilge ve Düşgören. Tek Güç kullanabilir. Rhuarc’ın eşlerinden biri ve eski bir Mızrağın Kızı’dır.' },
    bair: { bio: 'Aiel Bilgelerinden biri. Tel’aran’rhiod’da gezebilen bir Düşgören.' },
    seana: { bio: 'Aiel Bilgelerinden biri. Tel’aran’rhiod’da gezebilen bir Düşgören.' },
    melaine: { bio: 'Aiel Bilgelerinden biri. Tel’aran’rhiod’da gezebilir ve Tek Güç kullanabilir.' },
    heirn: { name: 'Heirn', bio: 'Taardad Aiellerinin Jindo boyunun şefi.' },
    couladin: { name: 'Couladin', bio: 'Shaido klanından bir Aiel savaşçısı ve Muradin’in kardeşi.' },
    muradin: { name: 'Muradin', bio: 'Shaido klanından bir Aiel ve klan şefliği adayı. Couladin’in kardeşi.' },
  },
  locations: [
    ...['egwene', ...wiseOnes].map(id => [id, 'chaendaerWiseCamp']),
    ...['lan', 'rhuarc', 'heirn'].map(id => [id, 'chaendaerTaardadCamp']),
    ['couladin', 'chaendaerSlope'],
    ...['rand', 'mat', 'aviendha', 'moiraine'].map(id => [id, 'rhuideanApproach', 'approximate']),
    ['muradin', 'rhuidean', 'reported', 'Couladin, Muradin’in Rhuidean’a girdiğini söylüyor.', { retainReport: true }],
  ],
  mentions: ['kari', 'elayne'],
};
