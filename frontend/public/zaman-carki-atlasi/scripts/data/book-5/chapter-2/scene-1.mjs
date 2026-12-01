const chiefs = ['bael', 'jheran', 'rhuarc', 'han', 'bruan', 'erim'];

export default {
  title: 'Rhuidean',
  place: 'rhuideanCouncil',
  summary: 'Rand altı Aiel klan şefiyle görüşür. Moiraine ve Lan şehirdeki arabaların hazırlıklarını izler.',
  facts: {
    han: { name: 'Han', aliases: ['Şef Han'], bio: 'Tomanelle Aiellerinin klan şefi.' },
    bruan: { name: 'Bruan', bio: 'Nakai Aiellerinin klan şefi.' },
    erim: { name: 'Erim', bio: 'Chareen Aiellerinin klan şefi.' },
  },
  locations: [
    ...['hadnan-kadere', 'lan'].map(id => [id, 'rhuideanPlaza']),
    ...['rand', 'asmodean', 'moiraine', 'egwene', ...chiefs].map(id => [id, 'rhuideanCouncil']),
  ],
  mentions: ['couladin', 'sammael', 'siuan', 'ilyena', 'elayne'],
};
