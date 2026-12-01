export default {
  title: 'Damane',
  place: 'tomanWaygateArea',
  summary: 'Yolcular Toman Burnu’nda karşılanır. Yol Kapısı çevresindeki karşılaşmanın ardından grup ayrılır.',
  facts: {
    egwene: { bio: 'Bran ile Marin al’Vere’nin kızı ve Beyaz Kule acemisi. Seanchanların elinde, Tek Güç’ü tasma aracılığıyla denetlenen bir damane olarak tutulur.' },
    suroth: { name: 'Yüce Leydi Suroth', aliases: ['Suroth'], bio: 'Toman Burnu’ndaki Seanchan kuvvetlerine komuta eden bir Yüce Leydi.' },
    elbar: { name: 'Elbar', bio: 'Yüce Leydi Suroth’un emrindeki Seanchan askeri.' },
    renna: { name: 'Renna', bio: 'Seanchanlı bir sul’dam. Egwene’in damane olarak eğitiminden sorumludur.' },
    alwhin: { name: 'Alwhin', bio: 'Suroth’un maiyetindeki Seanchanlı sul’dam.' },
    deain: { name: 'Deain', kind: 'history', bio: 'Seanchan anlatısına göre ilk a’damı Luthair Paendrag için yapan, Tek Güç kullanabilen kadın.' },
  },
  locations: [
    ['liandrin', 'tomanWaygateArea', 'approximate'],
    ['liandrin', 'waysTomanGate'],
    ...['egwene', 'min', 'suroth', 'elbar', 'renna', 'alwhin'].map(id => [id, 'falmeRoad', 'approximate']),
    ['nynaeve', 'tomanWaygateArea', 'approximate', 'Bölümün sonunda Elayne’le batıya yöneliyor.'],
    ['elayne', 'tomanWaygateArea', 'approximate', 'Bölümün sonunda Nynaeve’le batıya yöneliyor.'],
  ],
  mentions: ['turak', 'luthair-paendrag', 'deain', 'lini-eltring', 'rand'],
};
