export default {
  title: 'Işıklar Bayramı',
  place: 'cairhienTarValonConvoy',
  summary: 'Perrin ve yanındakiler Cairhien’de Rand’ın izine ulaşır. Beyaz Kule heyetinin kuzeye giden kampında Rand ve Min görülür.',
  facts: {
    sulin: {
      bio: 'Rhuidean’daki Kızların Çatısı’nın eski çatıhanımı ve Rand’ın çevresindeki kıdemli Mızrağın Kızı. Toh’unu tamamlamış ve yeniden cadin’sor giymiştir.',
    },
    desaine: {
      name: 'Desaine',
      bio: 'Sevanna’nın çevresindeki Shaido Bilgelerinden biri. Diğer Shaido Bilgeleri tarafından öldürülür.',
    },
    maringil: { bio: 'Cairhien’in önde gelen soylularından biri. Dobraine, zehirlenerek öldüğünü bildirir.' },
    meilan: { bio: 'Tear’ın Yüksek Lordlarından ve Cairhien’e gönderilen Tear ordusunun komutanı. Dobraine, öldürüldüğünü bildirir.' },
  },
  locations: [
    ...['perrin', 'herid-fel'].map(id => [id, 'cairhienSchool']),
    ...['perrin', 'faile', 'loial', 'sulin', 'dobraine', 'berelain', 'sorilea', 'rhuarc', 'amys', 'nandera']
      .map(id => [id, 'cairhienSunPalaceQuarters']),
    ...['rand', 'min', 'galina', 'erian', 'gawyn', 'sevanna'].map(id => [id, 'cairhienTarValonConvoy', 'approximate']),
    ...['coiren', 'katerine', 'nesune'].map(id => [id, 'cairhienTarValonConvoy', 'reported',
      'Beyaz Kule heyetinin Tar Valon yönünde yola çıktığı biliniyor.', { retainReport: true }]),
    ...['sevanna', 'therava', 'desaine'].map(id => [id, 'shaidoCampSouthOfDagger', 'approximate']),
  ],
  mentions: ['colavaere', 'maringil', 'meilan', 'dannil-lewin', 'elaida', 'alviarin', 'lews-therin'],
};
