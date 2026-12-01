const travelers = ['rand', 'egwene', 'moiraine', 'lan', 'mat', 'rhuarc', 'aviendha'];

export default {
  title: 'Taş’tan Çıkış',
  place: 'tearPortalStone',
  summary: 'Rand ve beraberindekiler Tear’ın doğusunda bir Geçit Taşı’na ulaşır.',
  facts: {},
  locations: travelers.map(id => [id, 'tearPortalStone', 'approximate']),
  mentions: ['jain', 'elayne', 'perrin', 'verin', 'lanfear'],
};
