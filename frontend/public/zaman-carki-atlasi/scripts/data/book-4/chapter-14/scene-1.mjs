export default {
  title: 'Mayene Âdetleri',
  place: 'stonePerrinRoom',
  summary: 'Tear Taşı’nda iki ayrı yolculuk konuşulur. Perrin, Faile ve Berelain henüz Taş’tadır.',
  facts: {},
  locations: [
    ['perrin', 'stonePerrinRoom'],
    ...['faile', 'berelain', 'rhuarc'].map(id => [id, 'stoneCorridor']),
  ],
  mentions: ['rand', 'loial', 'moiraine'],
};
