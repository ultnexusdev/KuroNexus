export default {
  title: 'Göz’de Karşılaşmalar',
  place: 'eyeCaveEntrance',
  summary: 'Yolcular mağarada Dünyanın Gözü’nü görüyor. Dışarı çıktıklarında Aginor ve Balthamel’le karşılaşıyorlar.',
  facts: {
    'green-man': { bio: 'Afet’in içindeki yeşil bahçede yaşayan ve Dünyanın Gözü’nü koruyan efsanevi varlık.' },
    aginor: { kind: 'person', bio: 'Karanlık Varlık’a hizmet eden Terkedilmişlerden biri. Tek Güç’ü kullanabilen tehlikeli bir adam.' },
    balthamel: { kind: 'person', bio: 'Karanlık Varlık’a hizmet eden Terkedilmişlerden biri. Yüzünü bir maskeyle gizler.' }
  },
  locations: [
    ['rand', 'eyeCaveEntrance', 'approximate', 'Mağara girişindeki karşılaşmanın ardından uzaklaşıyor.'],
    ['egwene', 'eyeCaveEntrance', 'approximate', 'Mağara girişindeki karşılaşmanın ardından uzaklaşıyor.'],
    ['perrin', 'eyeCaveEntrance', 'approximate'], ['mat', 'eyeCaveEntrance', 'approximate'],
    ['nynaeve', 'eyeCaveEntrance', 'approximate'], ['moiraine', 'eyeCaveEntrance', 'approximate'],
    ['lan', 'eyeCaveEntrance', 'approximate'], ['loial', 'eyeCaveEntrance', 'approximate'],
    ['aginor', 'eyeCaveEntrance', 'approximate', 'Mağara girişinden Rand’ın peşine düşüyor.'],
    ['balthamel', 'eyeCaveEntrance', 'approximate'], ['green-man', 'eyeOak', 'approximate'],
  ],
  mentions: ['lews-therin', 'ishamael', 'dark'],
};
