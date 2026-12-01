const travelers = [
  'rand', 'mat', 'perrin', 'egwene', 'nynaeve', 'moiraine', 'lan', 'loial'
];

export default {
  title: 'Yollardaki Karanlık',
  place: 'waysBridge',
  summary: 'Grup Caemlyn’deki geçitten Yollar’a giriyor. Loial’ın izlediği rota, kırılmış bir köprüde kesiliyor.',
  facts: {
    ramey: { name: 'Ramey', bio: 'Caemlyn’de Basel Gill’in hanındaki baş seyis.' },
    sheriam: { name: 'Sheriam', bio: 'Mavi Ajah mensubu bir Aes Sedai.' },
  },
  locations: [
    ...travelers.map(id => [id, 'caemlynWaygate']),
    ...travelers.map(id => [id, 'waysBridge']),
    ['basel-gill', 'queensBlessingYard'], ['ramey', 'queensBlessingYard'],
  ],
  mentions: ['sheriam'],
};
