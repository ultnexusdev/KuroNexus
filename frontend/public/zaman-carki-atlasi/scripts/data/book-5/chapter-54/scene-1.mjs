const arrivals = ['rand', 'mat', 'aviendha', 'asmodean', 'sulin', 'bael', 'enaila'];

export default {
  title: 'Caemlyn’e',
  place: 'caemlynThroneRoom',
  summary: 'Cairhien’den çıkan grup Caemlyn sarayının dışına ulaşır. Salidar’daki grubun düş sahneleri fiziksel konumlarını değiştirmez.',
  facts: {
    faolain: {
      bio: 'Beyaz Kule’de eğitim görmüş, Salidar’daki Aes Sedailerle birlikte olan bir Tek Güç kullanıcısı. Kabuledilmişliğin üzerinde bir konuma yükseltilmiştir.',
    },
  },
  locations: [
    ...arrivals.map(id => [id, 'cairhienSunPalaceHall']),
    ...arrivals.map(id => [id, 'caemlynPalaceExterior']),
    ...['rand', 'rahvin'].map(id => [id, 'caemlynThroneRoom']),
    ...['nynaeve', 'siuan', 'birgitte', 'theodrin', 'faolain'].map(id => [id, 'salidar']),
  ],
  mentions: [
    'amys', 'bair', 'melaine', 'sorilea', 'colavaere', 'hadnan-kadere', 'lanfear',
    'lan', 'elayne', 'min', 'leane', 'logain', 'gareth-bryne', 'cerandin', 'latelle',
    'moghedien', 'sheriam', 'graendal', 'sammael', 'morgase',
  ],
};
