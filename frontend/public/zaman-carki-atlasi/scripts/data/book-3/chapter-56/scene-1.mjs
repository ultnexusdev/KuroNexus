export default {
  title: 'Ejderin Halkı',
  place: 'stoneCouncilRoom',
  summary: 'Ertesi sabah grup Tear Taşı’nda Yüksek Lordların toplantı odasında bir araya gelir.',
  facts: {
    berelain: { name: 'Berelain', aliases: ['Mayene Başı', 'First of Mayene'], bio: 'Mayene Başı unvanıyla hüküm süren Mayene yöneticisi.' },
    boanne: { name: 'Boanne', aliases: ['Taralan Şarkıhanımı'], kind: 'lore', bio: 'Dördüncü Çağ’a ait Son Çağ şarkıları arasında anılan Taralan Şarkıhanımı.' },
    baalzamon: { bio: 'Rand ve Perrin’in düşlerinde de beliren, gözleri ve ağzı alevli esrarengiz adam. Egwene, Ishamael olabileceğini düşünür.' },
    rhuarc: { bio: 'Taardad Aiellerinin Dokuz Vadi boyundan bir klan şefi ve eski bir Kızıl Kalkan. Aiel klan şeflerinin Rhuidean’da aldığı Ejder işaretini sol kolunda taşır.' },
  },
  locations: [
    ...['mat', 'moiraine', 'egwene', 'elayne', 'nynaeve', 'rhuarc', 'berelain'].map(id => [id, 'stoneCouncilRoom']),
    ['rand', 'stoneOfTear', 'confirmed', 'Mat onu Callandor’la birlikte kalede görür.'],
    ['lan', 'stoneOfTear', 'reported', 'Mat onu önceki gece kalede gördüğünü hatırlar.', { retainReport: true }],
    ...['aviendha', 'bain', 'chiad'].map(id => [
      id, 'stoneOfTear', 'reported', 'Mat onlarla önceki gece kalede tanıştığını hatırlar.', { retainReport: true },
    ]),
    ['juilin-sandar', 'stoneOfTear', 'reported', 'Mat onun şafakta kaleden ayrıldığını hatırlar.', { retainReport: true }],
    ['joiya-byir', 'stoneOfTear', 'reported', 'Grup onun yakalandığını bildirir.', { retainReport: true }],
  ],
  mentions: ['perrin', 'faile', 'thom', 'ailhuin-guenna', 'amico-nagoyin', 'liandrin', 'be-lal', 'baalzamon', 'ishamael', 'verin', 'lanfear', 'lews-therin', 'dark', 'boanne'],
};
