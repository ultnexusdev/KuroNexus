export default {
  title: 'Tuzaklar',
  place: 'coldRocksWagons',
  summary: 'Soğuk Kayalar Mezrası’nda gece karışıklık çıkar. Rand ve Mat, mezradaki kervanın yanında yeniden buluşur.',
  facts: {
    seana: { bio: 'Aiel Bilgesi ve Tel’aran’rhiod’da gezebilen bir Düşgören. Soğuk Kayalar Mezrası’ndaki saldırıda öldü.' },
  },
  locations: [
    ['adelin', 'coldRocksMaidensRoof'],
    ...['aviendha', 'amys', 'melaine'].map(id => [id, 'coldRocksLianHouse']),
    ['seana', 'coldRocksHold'],
    ...['mat', 'rand', 'moiraine', 'rhuarc', 'hadnan-kadere', 'keille-shaogi', 'jasin-natael', 'isendre']
      .map(id => [id, 'coldRocksWagons']),
    ['couladin', 'shaidoLeftColdRocks', 'reported', 'Rhuarc, Shaidoların kuzeye gittiğini aktarır. Nereye vardıkları bilinmiyor.', { retainReport: true }],
  ],
  mentions: ['sevanna', 'min', 'elayne', 'ilyena', 'moghedien', 'perrin'],
};
