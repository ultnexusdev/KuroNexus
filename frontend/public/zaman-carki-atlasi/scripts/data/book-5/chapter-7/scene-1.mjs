const column = [
  'rand', 'mat', 'egwene', 'moiraine', 'lan', 'aviendha', 'asmodean', 'hadnan-kadere',
];

export default {
  title: 'Hareket',
  place: 'rhuideanChaendaerRoad',
  summary: 'Rand’ın kafilesi Rhuidean’dan ayrılıp Chaendaer yamacına çıkar.',
  facts: {
    sulin: { name: 'Sulin', bio: 'Rand’ın çevresindeki Mızrağın Kızlarından beyaz saçlı bir Aiel savaşçısı.' },
  },
  locations: [
    ['isendre', 'rhuideanMaidensRoof'],
    ['amys', 'rhuidean'],
    ...column.map(id => [id, 'rhuideanChaendaerRoad', 'approximate']),
  ],
  mentions: ['adelin', 'enaila', 'sulin', 'melaine', 'bair', 'siuan', 'nynaeve'],
};
