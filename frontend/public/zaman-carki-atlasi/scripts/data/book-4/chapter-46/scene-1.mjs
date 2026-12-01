const ship = ['coine', 'jorin'];
const awayFromTheHouse = ['liandrin', 'eldrith', 'marillin-gemalphin', 'jeaine-caide', 'asne', 'rianna-andomeran'];

export default {
  title: 'Peçeler',
  place: 'tanchicoThreePlumCourt',
  summary: 'Elayne ve Nynaeve, Calpene’de Egeanin’le karşılaşır ve Üç Erik Sarayı’na döner.',
  facts: {},
  locations: [
    ...['elayne', 'nynaeve', 'juilin-sandar', 'rendra', 'thom'].map(id => [id, 'tanchicoThreePlumCourt']),
    ['egeanin', 'tanchicoThreePlumOutside'],
    ['floran-gelb', 'tanchicoCalpeneStreets'],
    ...awayFromTheHouse.map(id => [
      id, 'tanchicoBlackAjahUnknown', 'reported',
      'Juilin, grubun kaldığı evi boş bulduğunu bildirir. Yeni konumları bilinmiyor.',
      { retainReport: true },
    ]),
    ...ship.map(id => [
      id, 'wavedancerAfterTanchico', 'reported',
      'Dalgadansözü Tanchico’dan ayrıldı. Dantora ve Cantorin yolculuk hedefleri.',
      { retainReport: true },
    ]),
  ],
  mentions: [
    'egwene', 'amys', 'aviendha', 'rand', 'perrin', 'faile', 'amathera',
    'bayle-domon', 'be-lal', 'ishamael', 'rahvin',
  ],
};
