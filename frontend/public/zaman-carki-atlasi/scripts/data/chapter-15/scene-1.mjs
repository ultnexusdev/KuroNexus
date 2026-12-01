export default {
  title: 'Dostlar ve Yabancılar',
  place: 'stagLion',
  summary: 'Rand, Baerlon’da Min ve Padan Fain’le konuşuyor. Sokakta Beyazpelerinlerle karşılaşan gençler daha sonra hana dönüyor.',
  facts: {
    min: {
      aliases: ['Min', 'Geyik ve Aslan’daki genç kadın'],
      bio: 'İnsanların çevresinde, hayatlarına dair ipuçları verebilen imgeler gören bir genç kadın. Moiraine’i tanır.',
    },
    sara: {
      name: 'Sara',
      aliases: ['Geyik ve Aslan’ın aşçısı'],
      bio: 'Baerlon’daki Geyik ve Aslan Hanı’nın aşçısı.',
    },
    ciel: {
      name: 'Ciel',
      bio: 'Baerlon’daki Geyik ve Aslan Hanı’nın görevlilerinden.',
    },
    'dain-bornhald': {
      name: 'Lord Bornhald',
      aliases: ['Bornhald', 'Beyazpelerin Bornhald'],
      bio: 'Beyazpelerin olarak bilinen Işığın Çocukları’na mensup Bornhald ailesinden bir subay.',
    },
    'eward-congar': {
      name: 'Eward Congar',
      aliases: ['Eward'],
      bio: 'İki Nehir’de yaşayan, Congar ailesine mensup bir köylü.',
    }
  },
  locations: [
    ['rand', 'stagLion'],
    ['mat', 'stagLion'],
    ['perrin', 'stagLion'],
    ['thom', 'stagLion'],
    ['min', 'stagLionYard'],
    ['peddler', 'baerlon', 'confirmed', 'Rand en son onu Baerlon’daki bir ara sokakta görüyor.'],
    ['dain-bornhald', 'baerlon', 'confirmed', 'Şehir devriyesi gelince diğer iki Beyazpelerinle birlikte uzaklaşıyor.'],
    ['fitch', 'stagLion'],
    ['sara', 'stagLion'],
    ['ciel', 'stagLion'],
    ['mutch', 'stagLionStables'],
    ['nynaeve', 'stagLion', 'reported', 'Perrin, Nynaeve’in handa Moiraine’le görüşmekte olduğunu söylüyor.'],
    ['moiraine', 'stagLion', 'reported', 'Perrin’e göre Nynaeve’le handa konuşuyor.'],
  ],
  mentions: ['hightower', 'baalzamon', 'eward-congar', 'egwene', 'lan'],
};
