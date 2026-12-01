export default {
  title: 'Seçimler',
  place: 'cairhienDockWagons',
  summary: 'Güneş Sarayı’ndan çıkan grup Cairhien rıhtımındaki arabalara ulaşır. İki kişi orada bir geçidin ardında gözden kaybolur.',
  facts: {
    'hadnan-kadere': {
      bio: 'Saldaealı bir tüccar ve kervan sahibi. Çocukluğundan beri Karanlıkdostuydu. Cairhien’de öldürülür.',
    },
  },
  locations: [
    ...['rand', 'aviendha', 'asmodean', 'mat', 'egwene', 'moiraine']
      .map(id => [id, 'cairhienSunPalaceQuarters']),
    ...['rand', 'aviendha', 'asmodean', 'mat', 'egwene', 'moiraine', 'lan', 'lanfear', 'hadnan-kadere']
      .map(id => [id, 'cairhienDockWagons']),
    ...['moiraine', 'lanfear'].map(id => [id, 'cairhienDoorwayUnknown']),
  ],
  mentions: [
    'rahvin', 'sulin', 'enaila', 'rhuarc', 'amys', 'bair', 'melaine', 'sorilea',
    'colavaere', 'lews-therin', 'melindhra', 'sammael', 'thom', 'ilyena',
  ],
};
