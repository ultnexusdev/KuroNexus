export default {
  title: 'Bilgeler Arasında',
  place: 'rhuideanWiseOnesCamp',
  summary: 'Egwene ve Aviendha, Rhuidean dışındaki Bilgeler kampındadır.',
  facts: {
    sorilea: { name: 'Sorilea', bio: 'Chareen Aiellerinin Jarra boyundan, Shende Mezrası’nın Bilgesi. Tek Güç’ü az miktarda yönlendirebilir.' },
    dorindha: { name: 'Dorindha', bio: 'Goshien Aiellerinin klan şefi Bael’in eşi.' },
    egwene: {
      bio: 'Bran ile Marin al’Vere’nin kızı, Beyaz Kule’de bir Kabuledilmiş ve Toprak akışlarında güçlü bir yönlendirici. Amys, Bair ve Melaine’in yanında Düşgezmeyi öğrenir.',
    },
  },
  locations: ['egwene', 'aviendha', 'amys', 'bair', 'melaine', 'moiraine']
    .map(id => [id, 'rhuideanWiseOnesCamp', 'approximate']),
  mentions: ['hadnan-kadere', 'rand', 'elayne', 'nynaeve', 'rhuarc', 'bael', 'sorilea', 'dorindha', 'isendre'],
};
