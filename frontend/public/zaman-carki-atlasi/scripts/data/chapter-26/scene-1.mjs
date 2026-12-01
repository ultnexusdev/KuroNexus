export default {
  title: 'Beyazköprü',
  place: 'whitebridgeSquare',
  summary: 'Spray Beyazköprü’de duruyor. Rand ve Mat, Thom’un meydanda karşılarına çıkan Myrddraal’i oyalamasıyla şehirden kaçıyor.',
  facts: {
    bartim: { name: 'Bartim', aliases: ['Beyazköprü hancısı'], bio: 'Beyazköprü’de bir hanın işletmecisi.' },
    owyn: { name: 'Owyn', aliases: ['Thom’un yeğeni'], kind: 'past', bio: 'Thom Merrilin’in yeğeni.' },
    morgase: { name: 'Kraliçe Morgase', aliases: ['Morgase'], bio: 'Andor kraliçesi.' }
  },
  locations: [
    ['rand', 'whitebridgeEast', 'approximate'], ['mat', 'whitebridgeEast', 'approximate'],
    ['thom', 'whitebridgeSquare', 'confirmed', 'Rand ve Mat, Thom’u en son Myrddraal’in karşısına çıkarken görüyor.'],
    ['bayle-domon', 'whitebridgeDock'],
    ['floran-gelb', 'wayfarersRest'], ['bartim', 'wayfarersRest'],
    ['logain', 'lugardAround', 'reported', 'Bartim burada yakalandığını aktarıyor. Konvoyun güncel yeri belirsiz.'],
  ],
  mentions: ['owyn', 'morgase'],
};
