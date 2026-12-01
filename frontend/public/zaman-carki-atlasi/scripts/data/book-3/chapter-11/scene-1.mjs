export default {
  title: 'Tar Valon',
  place: 'tarValon',
  summary: 'Grup Darein’den Tar Valon’a geçer. Hurin ayrılırken diğer yolcular Beyaz Kule’ye ulaşır.',
  facts: {
    faolain: { name: 'Faolain', bio: 'Beyaz Kule’de eğitim gören bir Kabuledilmiş.' },
    theodrin: { name: 'Theodrin', bio: 'Beyaz Kule’de eğitim gören bir Kabuledilmiş.' },
  },
  locations: [
    ...['egwene', 'nynaeve', 'elayne', 'verin', 'mat', 'hurin'].map(id => [id, 'darein']),
    ['hurin', 'tarValonBridge', 'confirmed', 'Köprüyü geçtikten sonra gruptan ayrılıyor.'],
    ...['verin', 'mat', 'sheriam'].map(id => [id, 'tarValon']),
    ...['egwene', 'nynaeve', 'elayne', 'faolain', 'theodrin'].map(id => [id, 'towerNoviceRooms']),
  ],
  mentions: ['agelmar', 'easar', 'siuan'],
};
