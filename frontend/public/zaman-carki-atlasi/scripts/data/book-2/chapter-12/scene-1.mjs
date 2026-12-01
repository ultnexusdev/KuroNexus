const medoParty = ['egwene', 'nynaeve', 'siuan', 'leane', 'anaiya', 'alanna', 'alviarin', 'tomas'];

export default {
  title: 'Desen’e Dokunanlar',
  place: 'medo',
  summary: 'Tar Valon’a yönelen Aes Sedai heyeti Mora Nehri’ndeki Medo’ya varıyor. Egwene, yolculukta gördüğü rüyaları Anaiya’ya anlatıyor.',
  facts: {
    alviarin: { name: 'Alviarin', bio: 'Beyaz Kule’den bir Aes Sedai.' },
    sheriam: { aliases: ['Acemiler Hanımı'], bio: 'Mavi Ajah mensubu Aes Sedai ve Beyaz Kule’deki acemilerin eğitiminden sorumlu Acemiler Hanımı.' },
    padwhin: { name: 'Padwhin Usta', aliases: ['Padwhin'], bio: 'Emond Meydanı’nın marangozu.' }
  },
  locations: [
    ...medoParty.map(id => [id, 'medo', 'approximate']),
    ['moiraine', 'shienarWestRoad', 'approximate', 'Medo’dan önceki yol kesiminde heyetten ayrılıyor. Sonraki konumu bilinmiyor.'],
    ['lan', 'shienarWestRoad', 'approximate', 'Medo’dan önce Moiraine’le heyetten ayrılıyor.'],
    ['liandrin', 'shienarWestRoad', 'approximate', 'Medo’ya varılmadan heyetten ayrılıyor.'],
    ['verin', 'shienarWestRoad', 'approximate', 'Medo’ya varılmadan heyetten ayrılıyor.'],
  ],
  mentions: ['rand', 'ingtar', 'agelmar', 'sheriam', 'padwhin'],
};
