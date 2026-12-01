export default {
  title: 'Ateşle Oynamak',
  place: 'stoneRandRoom',
  summary: 'Egwene ve Elayne, Tear Taşı’nda Rand’ı ziyaret eder.',
  facts: {},
  locations: [
    ...['rand', 'elayne'].map(id => [id, 'stoneRandRoom']),
    ...['gaul', 'egwene'].map(id => [id, 'stoneCorridor']),
    ['torean', 'stoneRandRoom', 'reported', 'Gaul, Torean’ın daha önce Rand’ı ziyaret ettiğini söyler.'],
  ],
  mentions: ['nynaeve', 'mat', 'moiraine', 'sheriam'],
};
