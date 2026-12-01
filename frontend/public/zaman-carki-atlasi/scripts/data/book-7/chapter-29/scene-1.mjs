export default {
  title: 'Kuşlar Festivali',
  place: 'ebouDarRoseOfEldar',
  summary: 'Ebou Dar’da Kuşlar Festivali başlar. Mat ve yanındakiler Eldar Gülü’ne döner.',
  facts: {},
  locations: [
    ['tylin', 'ebouDarMatRooms'],
    ['olver', 'ebouDarBirdFestival', 'approximate', 'Saraydan festivale doğru ayrılır.'],
    ...['nalesean', 'birgitte', 'beslan'].map(id => [id, 'ebouDarRoseOfEldar']),
    ['mat', 'ebouDarWeaverStreet'],
    ['reanne', 'ebouDarReanneHouse'],
  ],
  mentions: ['old-cully'],
};
