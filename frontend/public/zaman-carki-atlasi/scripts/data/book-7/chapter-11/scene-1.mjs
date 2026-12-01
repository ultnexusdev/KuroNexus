export default {
  title: 'Bir Yemin',
  place: 'murandyCumbarTrail',
  summary: 'Theodrin ve Faolain Egwene’le konuşur. Ardından Egwene, Siuan ve Myrelle, Gareth Bryne’la birlikte kamptan çıkar.',
  facts: {
    theodrin: {
      bio: 'Kendi engelini aşmış ve Nynaeve’in eğitimine yardım etmiş bir Aes Sedai. Salidar’da Kahverengi Ajah’ı seçer.',
    },
    faolain: { bio: 'Salidar’da Egwene tarafından Aes Sedai derecesine yükseltilmiş bir yönlendirici. Mavi Ajah’ı seçer.' },
  },
  locations: [
    ...['egwene', 'theodrin', 'faolain', 'siuan', 'myrelle', 'gareth-bryne', 'lelaine-akashi', 'romanda', 'takima']
      .map(id => [id, 'murandyCumbarCamp', 'approximate']),
    ...['egwene', 'siuan', 'gareth-bryne', 'myrelle'].map(id => [id, 'murandyCumbarTrail', 'approximate']),
  ],
  mentions: ['delana', 'arangar', 'elaida', 'sheriam', 'guaire'],
};
