export default {
  title: 'Bağlanmış',
  place: 'towerTestingChamber',
  summary: 'Sınama Beyaz Kule’de sona erer. Egwene daha sonra Nynaeve’in odasına gider.',
  facts: {
    egwene: { bio: 'Bran ile Marin al’Vere’nin kızı ve Beyaz Kule’de bir Kabuledilmiş. Toprak akışlarında güçlüdür. Verin, onun bir Düşgören olabileceğini düşünür.' },
    elayne: { bio: 'Kraliçe Morgase’ın kızı ve Andor tahtının veliahtı. Beyaz Kule’de bir Kabuledilmiş.' },
    alviarin: { bio: 'Beyaz Ajah mensubu bir Aes Sedai.' },
  },
  locations: [
    ...['siuan', 'alviarin', 'sheriam', 'elaida', 'alanna'].map(id => [id, 'towerTestingChamber']),
    ...['egwene', 'nynaeve', 'elayne'].map(id => [id, 'nynaeveTowerRoom']),
  ],
  mentions: ['verin', 'rand', 'trial-joiya'],
};
