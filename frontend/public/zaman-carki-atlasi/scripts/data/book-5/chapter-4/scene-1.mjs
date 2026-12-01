export default {
  title: 'Alacakaranlık',
  place: 'rhuideanMaidensRoof',
  summary: 'Rand, Mızrağın Kızları’nın kaldığı yapıya döner. Aviendha ve Isendre odasına gelir.',
  facts: {
    isendre: {
      bio: 'Hadnan Kadere’nin kervanıyla Aiel Kıraçları’na gelen bir Karanlıkdostu. Rhuidean’da Mızrağın Kızları’nın hizmetindedir.',
    },
    'hadnan-kadere': {
      bio: 'Aiel Kıraçları’nda bir çerçi kervanı işleten tüccar ve Karanlıkdostu.',
    },
  },
  locations: ['rand', 'adelin', 'aviendha', 'isendre'].map(id => [id, 'rhuideanMaidensRoof']),
  mentions: ['asmodean', 'moiraine', 'hadnan-kadere', 'amys', 'bair', 'melaine', 'elayne', 'min'],
};
