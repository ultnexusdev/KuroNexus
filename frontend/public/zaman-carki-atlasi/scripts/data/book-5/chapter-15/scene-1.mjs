export default {
  title: 'Düşlerde Öğrenilebilen',
  place: 'aielCampTowardsJangai',
  summary: 'Düş Dünyası’ndaki Kule görüşmesinden sonra Nynaeve Sienda’daki odasında, Egwene ise Aiel kampında uyanır.',
  facts: {
    timolan: { name: 'Timolan', bio: 'Miagoma Aiellerinin klan şefi.' },
    'sierin-vayu': {
      name: 'Sierin Vayu', aliases: ['Sierin'], kind: 'history',
      bio: 'Gri Ajah kökenli eski bir Amyrlin. Moiraine ve Siuan’ın Yenidendoğan Ejder’i aramaya başladığı dönemde göreve geldi.',
    },
  },
  locations: [
    ['nynaeve', 'siendaLightOfTruth'],
    ...['egwene', 'rand', 'aviendha', 'enaila', 'asmodean', 'moiraine', 'lan'].map(id => [id, 'aielCampTowardsJangai']),
  ],
  mentions: [
    'elaida', 'joline', 'bonwhin', 'davram-bashere', 'tenobia', 'pedron-niall', 'siuan', 'elayne',
    'timolan', 'sierin-vayu', 'bair', 'amys', 'moghedien', 'perrin', 'faile', 'mat', 'thom',
  ],
};
