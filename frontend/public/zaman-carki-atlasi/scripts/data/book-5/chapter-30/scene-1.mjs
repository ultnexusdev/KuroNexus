export default {
  title: 'Bir İddia',
  place: 'eianrodBridge',
  summary: 'Rand, Eianrod’da Cairhien’den gelen heyetle görüşür. Heyetin kente dönüşü için varış henüz görülmez.',
  facts: {
    mangin: { name: 'Mangin', bio: 'Taardad Aiellerinin Jindo boyundan bir savaşçı. Rhuarc’ın yanındadır.' },
    edorion: { name: 'Edorion', bio: 'Tear’ın Selorna Hanesi’nden bir soylu ve Cairhien’den yardım aramaya çıkan heyetin önderlerinden biri.' },
    estean: { name: 'Estean', bio: 'Tear’ın Andiama Hanesi’nden bir soylu ve Cairhien’den gelen heyetin üyelerinden biri.' },
    meresin: { name: 'Meresin', bio: 'Cairhien’in Daganred Hanesi’nden bir soylu. Cairhien’den yardım aramaya çıkan heyette yer alır.' },
  },
  locations: [
    ...['sulin', 'rhuarc', 'mangin', 'edorion', 'estean', 'meresin'].map(id => [id, 'eianrodBridge']),
    ['rand', 'eianrod'],
    ...['couladin', 'meilan'].map(id => [
      id, 'cairhienSiege', 'reported', 'Cairhien’den gelen heyet Shaido kuşatmasını ve Meilan’ın kent savunmasını yönettiğini bildirir.',
    ]),
  ],
  mentions: ['moiraine', 'asmodean', 'semirhage', 'lews-therin', 'bael', 'jheran', 'adelin', 'enaila', 'elayne'],
};
