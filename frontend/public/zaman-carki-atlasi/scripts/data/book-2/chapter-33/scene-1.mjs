export default {
  title: 'Karanlıktan Bir Mesaj',
  place: 'greatTreeInn',
  summary: 'İz, Barthanes’in bahçesindeki Yol Kapısı’na çıkar. Grup hana dönüp izleyeceği yolu yeniden tartışır.',
  facts: {},
  locations: [
    ...['rand', 'mat', 'loial', 'ingtar', 'verin', 'perrin', 'tiedra'].map(id => [id, 'greatTreeInn']),
    ['hurin', 'greatTreeInn', 'confirmed', 'Gruptan aldığı haberi Uno’ya iletmek için ayrılıyor.'],
    ['barthanes', 'barthanesManor'],
    ['machin-shin', 'waysBarthanesGate'],
  ],
  mentions: ['peddler', 'uno', 'galldrian'],
};
