export default {
  title: 'Bir Mesajı Almak',
  place: 'illianSammaelRooms',
  summary: 'Graendal, Sammael ile Illian’da görüşür. Görüşmeden sonra ayrılır.',
  facts: {},
  locations: [
    ['graendal', 'illianSammaelRooms'],
    ['sammael', 'illianSammaelRooms'],
    ['graendal', 'illianGraendalDeparture'],
    ['mesaana', 'tarValon', 'reported', 'Graendal, Mesaana’nın Beyaz Kule’de olduğunu söyler.', { retainReport: true }],
  ],
  mentions: [
    'rand', 'aginor', 'demandred', 'mesaana', 'semirhage', 'asmodean', 'lanfear', 'moghedien',
    'ishamael', 'rahvin',
  ],
};
