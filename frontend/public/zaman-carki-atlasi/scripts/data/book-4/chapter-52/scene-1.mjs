const atTheInn = ['nynaeve', 'elayne', 'egeanin', 'thom', 'juilin-sandar', 'bayle-domon', 'rendra'];
const riding = ['egwene', 'amys', 'bair', 'rand'];

export default {
  title: 'İhtiyaç',
  place: 'tanchicoThreePlumCourt',
  summary: 'Nynaeve, Düşler Dünyası’nda gördüklerini Üç Erik Sarayı’ndaki arkadaşlarına anlatır.',
  facts: {
    birgitte: { bio: 'Yayıyla tanınan efsanevi okçu ve Valere Borusu Kahramanları’ndan biri. Yeni yaşamını beklerken Tel’aran’rhiod’da bulunur.' },
  },
  locations: [
    ...atTheInn.map(id => [id, 'tanchicoThreePlumCourt']),
    ...riding.map(id => [
      id, 'alcairDalRoad', 'reported',
      'Egwene, grubun Alcair Dal’a doğru yolda olduğunu bildirir. Kesin yer belirtilmez.', { retainReport: true },
    ]),
  ],
  mentions: ['seana', 'amathera', 'temaile-kinderode', 'birgitte', 'gaidal', 'moghedien', 'asmodean', 'lanfear'],
};
