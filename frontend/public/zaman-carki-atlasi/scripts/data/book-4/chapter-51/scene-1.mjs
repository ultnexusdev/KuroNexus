const guests = ['elayne', 'nynaeve', 'egeanin', 'rendra', 'bayle-domon', 'thom', 'juilin-sandar'];
const sightings = ['marillin-gemalphin', 'asne', 'rianna-andomeran', 'jeaine-caide'];

export default {
  title: 'Tanchico’da Keşifler',
  place: 'tanchicoThreePlumCourt',
  summary: 'Üç Erik Sarayı’ndaki grup Panarch’ın Sarayı hakkında yeni haberler alır.',
  facts: {
    egeanin: { bio: 'Tanchico’da Elidar Hanım adını kullanan Seanchan kaptanı. Falme’den kaçan sul’dam’ları bulmakla görevlidir.' },
    amathera: { bio: 'Kral Andric’in desteklediği Tarabon Panarch’ı.' },
  },
  locations: [
    ...guests.map(id => [id, 'tanchicoThreePlumCourt']),
    ...sightings.map(id => [
      id, 'tanchicoPanarchPalace', 'reported',
      'Üç Erik Sarayı’nda aktarılan gözlemler.', { retainReport: true },
    ]),
    ['amathera', 'tanchicoPanarchPalace', 'reported', 'Sarayda bulunduğu Üç Erik Sarayı’nda aktarılır.', { retainReport: true }],
    ['jaichim-carridin', 'tanchicoPanarchPalace', 'reported', 'Beyazpelerinlerin sarayı tuttuğu aktarılır.', { retainReport: true }],
    ['bethamin', 'bethaminReleased', 'reported', 'Egeanin, Bethamin’i serbest bıraktığını söyler. Sonraki konumu bilinmiyor.', { retainReport: true }],
  ],
  mentions: ['rand', 'egwene'],
};
