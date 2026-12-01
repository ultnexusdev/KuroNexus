export default {
  title: 'Sarayda',
  place: 'tanchicoPalaceMuseum',
  summary: 'Elayne, Nynaeve ve Egeanin Panarch’ın Sarayı’na girer. Sarayın farklı bölümlerinde görülürler.',
  facts: {},
  locations: [
    ...['bayle-domon', 'jaichim-carridin'].map(id => [id, 'tanchicoPalaceEntrance']),
    ['marillin-gemalphin', 'tanchicoPalaceKitchen'],
    ...['elayne', 'egeanin', 'amathera'].map(id => [id, 'tanchicoPanarchPalace']),
    ['temaile-kinderode', 'tanchicoAmatheraRooms'],
    ['nynaeve', 'tanchicoPalaceMuseum'],
    ...['moghedien', 'jeaine-caide'].map(id => [
      id, 'tanchicoPalaceMuseum', 'confirmed', 'Son görüldüğü yer. Bölüm sonunda nerede olduğu bilinmiyor.',
    ]),
  ],
  mentions: ['thom', 'juilin-sandar', 'rahvin'],
};
