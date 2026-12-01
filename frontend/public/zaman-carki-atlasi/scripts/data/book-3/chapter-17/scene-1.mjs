export default {
  title: 'Kızıl Aes Sedai',
  place: 'nynaeveTowerRoom',
  summary: 'Elaida ve Sheriam, Nynaeve’in odasına gelir.',
  facts: {
    elaida: { bio: 'Kırmızı Ajah mensubu bir Aes Sedai. Kraliçe Morgase’ın danışmanı olarak görev yapmıştır.' },
  },
  locations: ['egwene', 'nynaeve', 'elayne', 'elaida', 'sheriam'].map(id => [id, 'nynaeveTowerRoom']),
  mentions: ['liandrin', 'mat', 'siuan', 'rand'],
};
