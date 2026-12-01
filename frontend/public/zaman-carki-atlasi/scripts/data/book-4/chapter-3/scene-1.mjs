export default {
  title: 'Düşünceler',
  place: 'stoneRandRoom',
  summary: 'Perrin ve Moiraine, Tear Taşı’nda Rand’ın odasına gider.',
  facts: {
    torean: { name: 'Yüksek Lord Torean', aliases: ['Torean', 'Lord Torean'], bio: 'Tear’ın Yüksek Lordlarından biri.' },
  },
  locations: [
    ['torean', 'stoneCorridor'],
    ['berelain', 'stoneCorridor'],
    ['faile', 'stoneCorridor'],
    ...['rand', 'bain', 'chiad'].map(id => [id, 'stoneRandRoom']),
    ...['perrin', 'rhuarc', 'moiraine', 'lan'].map(id => [id, 'stoneCorridor']),
  ],
  mentions: ['mat', 'dark'],
};
