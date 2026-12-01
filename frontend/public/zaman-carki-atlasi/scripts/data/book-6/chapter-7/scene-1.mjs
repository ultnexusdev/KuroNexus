export default {
  title: 'Düşünce Meselesi',
  place: 'salidarPrivateRoom',
  summary: 'Elayne ve Nynaeve bedenleri Salidar’da kalırken Tel’aran’rhiod’da diğerleriyle buluşur.',
  facts: {
    'mattin-stepaneos': {
      name: 'Kral Mattin Stepaneos', aliases: ['Mattin Stepaneos', 'Mattin'],
      bio: 'Illian’ın kralı. Beyaz Kule’yle yürütülen görüşmelere dair bir raporda adı geçer.',
    },
    roedran: { name: 'Kral Roedran', aliases: ['Roedran'], bio: 'Murandy’nin kralı.' },
    tylin: { name: 'Kraliçe Tylin', aliases: ['Tylin'], bio: 'Altara’nın kraliçesi.' },
    shemerin: {
      bio: 'Beyaz Kule’de Sarı Ajah mensubuyken Kabuledilmişliğe indirilen Tek Güç kullanıcısı. Kule’den kaçtığı bir raporda belirtilir.',
    },
  },
  locations: [
    ...['elayne', 'nynaeve'].map(id => [id, 'salidarPrivateRoom']),
    ['min', 'salidarEmbassyEnRoute', 'reported',
      'Elayne, Min’in birlikte yol aldığı heyetin Caemlyn yolunun yarısını geçmiş olabileceğini düşünür.',
      { retainReport: true }],
  ],
  mentions: [
    'sammael', 'siuan', 'leane', 'anaiya', 'beonin', 'carlinya', 'morvrin', 'myrelle', 'sheriam',
    'tiana-noselle', 'egwene', 'elaida', 'alviarin', 'danelle', 'mattin-stepaneos', 'roedran', 'tylin',
    'alliandre', 'moiraine', 'shemerin', 'ronde-macura', 'rand', 'demandred',
  ],
};
