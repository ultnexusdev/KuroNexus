export default {
  title: 'Gözlemler ve Keşifler',
  place: 'towerTrainingYard',
  summary: 'Mat, Beyaz Kule’nin talim avlusuna uğrar ve ardından avludan ayrılır.',
  facts: {
    mat: { bio: 'Abell Cauthon’un oğlu ve değnek dövüşünde usta bir İki Nehirli. Yaşadığı sürece Valere Borusu’yla bağı vardır. Shadar Logoth hançeriyle olan bağı kopmuştur.' },
    hammar: { name: 'Hammar', aliases: ['Hammar Gaidin'], bio: 'Beyaz Kule’nin talim avlusunda Muhafız adaylarını eğiten bir Muhafız.' },
    jearom: { name: 'Jearom', kind: 'history', bio: 'Hammar’ın gelmiş geçmiş en büyük kılıç ustası olarak andığı efsanevi dövüşçü.' },
  },
  locations: [
    ...['hammar', 'galad', 'gawyn'].map(id => [id, 'towerTrainingYard']),
    ['mat', 'towerGrounds', 'confirmed', 'Talim avlusundan çıkıp ağaçların arasına ilerler.'],
  ],
  mentions: ['egwene', 'nynaeve', 'elayne', 'else', 'rand', 'abell', 'tam', 'jearom'],
};
