export default {
  title: 'Farklı Bir Dans',
  place: 'remenSquare',
  summary: 'Perrin’in Remen meydanında karşılaştığı Aiel, adını açıklar.',
  facts: {
    gaul: { name: 'Gaul', bio: 'Shaarad Aiellerinin İmran boyundan bir Taş Köpek savaşçısı.' },
    sarien: { name: 'Sarien', bio: 'Gaul’un yol arkadaşı olan bir Aiel savaşçısı.' },
  },
  locations: [
    ...['loial', 'moiraine', 'gainor-furlan', 'orban'].map(id => [id, 'remenInn']),
    ...['perrin', 'lan', 'gaul'].map(id => [id, 'remenSquare']),
    ['gaul', 'gaulLeftRemen'],
    ['sarien', 'remenVicinity', 'reported', 'Gaul, Sarien’in Remen yakınındaki pusuda öldüğünü anlatır.', { retainReport: true }],
  ],
  mentions: ['masema', 'haral', 'rand', 'gann', 'dawn-prophecy'],
};
