const travelers = ['rand', 'loial', 'hurin', 'selene'];

export default {
  title: 'Hançerin Altında',
  place: 'daggerSlopeCamp',
  summary: 'Hurin, dağın eteğinde bir ateş görür. Rand ve Loial, Padan Fain’in kampına gizlice gider.',
  facts: {},
  locations: [
    ...travelers.map(id => [id, 'daggerSlopeCamp', 'approximate']),
    ['peddler', 'daggerNorthCamp', 'approximate'],
  ],
  mentions: ['mat', 'agelmar'],
};
