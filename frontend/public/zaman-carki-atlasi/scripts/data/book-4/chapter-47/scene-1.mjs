const departing = ['siuan', 'leane', 'min', 'logain'];

export default {
  title: 'Bir Görünün Gerçekliği',
  place: 'tarValonBridgeRoad',
  summary: 'Beyaz Kule’de bir darbe gerçekleşir. Min ve beraberindekiler Kule’den ayrılır.',
  facts: {
    siuan: {
      aliases: ['Siuan', 'Siuan Sanche', 'Eski Amyrlin'],
      bio: 'Tear’ın Maule semtinde balıkçı bir ailede doğan eski Amyrlin. Tek Güç’le bağı kesilmiştir. Moiraine’in Kule yıllarından arkadaşıdır.',
    },
    leane: { bio: 'Siuan Sanche’ın eski Vakayiname Muhafızı. Tek Güç’le bağı kesilmiştir.' },
    elaida: {
      aliases: ['Elaida Sedai', 'Amyrlin', 'Amyrlin Makamı', 'Tar Valon’un Alevi'],
      bio: 'Kırmızı Ajah kökenli, Kehanet yeteneğine sahip yeni Amyrlin. Önceden Kraliçe Morgase’ın danışmanıydı.',
    },
    alviarin: { bio: 'Beyaz Ajah mensubu Aes Sedai ve Elaida’nın Vakayiname Muhafızı.' },
    gawyn: { bio: 'Kraliçe Morgase’ın oğlu ve Elayne’in kardeşi. Beyaz Kule’de eğitim gören Gençler’e önderlik eder.' },
    danelle: { name: 'Danelle', bio: 'Kahverengi Ajah mensubu bir Aes Sedai. Kule kütüphanesinin genişletilmesini denetler ve Elaida’yı destekler.' },
    masema: {
      aliases: ['Peygamber'],
      bio: 'Eski Shienarlı asker. Ghealdan’da Yenidendoğan Ejder adına vaaz veren Peygamber olarak tanınır.',
    },
  },
  locations: [
    ...departing.map(id => [id, 'tarValonBridgeRoad']),
    ['gawyn', 'towerAlindrelleGate'],
    ...['alviarin', 'elaida'].map(id => [id, 'towerCorridors']),
    ['danelle', 'amyrlinStudy'],
    ['alric', 'amyrlinAntechamber'],
    ['laras', 'towerKitchens'],
    ['masema', 'ghealdan', 'reported', 'Siuan’ın okuduğu rapor, Ghealdan’da vaaz verdiğini bildiriyor.', { retainReport: true }],
  ],
  mentions: [
    'sahra-covenry', 'moiraine', 'saldaea-false-dragon', 'rand', 'hammar', 'coulin',
    'anaiya', 'sheriam', 'elayne', 'egwene',
  ],
};
