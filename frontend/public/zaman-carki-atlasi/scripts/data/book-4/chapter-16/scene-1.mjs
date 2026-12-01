export default {
  title: 'Vedalar',
  place: 'stoneOfTear',
  summary: 'Perrin ve arkadaşları ile Nynaeve, Elayne ve Egwene ayrı yolculuklara hazırlanır.',
  facts: {},
  locations: [
    ['loial', 'stoneLoialRoom'],
    ['faile', 'stoneLoialRoom'],
    ['perrin', 'stoneCorridor'],
    ['gaul', 'stoneCorridor'],
    ...['nynaeve', 'elayne', 'egwene'].map(id => [id, 'stoneNynaeveRoom']),
    ['lan', 'stoneCorridor'],
  ],
  mentions: ['rand', 'moiraine', 'siuan', 'aviendha', 'machin-shin'],
};
