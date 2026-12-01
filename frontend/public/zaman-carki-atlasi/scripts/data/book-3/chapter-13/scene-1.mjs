export default {
  title: 'Cezalar',
  place: 'amyrlinStudy',
  summary: 'Egwene, Elayne ve Nynaeve Beyaz Kule’de Amyrlin’in huzuruna çıkar.',
  facts: {
    marris: { name: 'Marris', aliases: ['Marris Sedai'], bio: 'Beyaz Kule’den bir Aes Sedai.' },
    liandrin: { bio: 'Beyaz Kule’de Kırmızı Ajah mensubu olarak tanınan bir Aes Sedai. Kara Ajah’a bağlıdır.' },
  },
  locations: [
    ...['faolain', 'theodrin', 'leane'].map(id => [id, 'amyrlinAntechamber']),
    ...['siuan', 'egwene', 'nynaeve', 'elayne'].map(id => [id, 'amyrlinStudy']),
    ['liandrin', 'liandrinAfterDeparture', 'reported', 'Siuan, Liandrin’in Beyaz Kule’den kaybolduğunu söylüyor.', { retainReport: true }],
  ],
  mentions: ['marris', 'verin', 'morgase', 'elaida', 'galad', 'gawyn', 'sheriam'],
};
