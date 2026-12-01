const rahadSearchers = ['mat', 'nalesean', 'elayne', 'birgitte', 'nynaeve', 'aviendha', 'vandene', 'adeleas'];

export default {
  title: 'Güç Örgüleri',
  place: 'altaraAesSedaiCamp',
  summary: 'Arama Ebou Dar’ın Rahad mahallesinde sürer. Salidar’dan ayrılan ordu kuzeye ilerlerken Lan, Myrelle’le buluşur.',
  facts: {
    asra: {
      name: 'Asra',
      bio: 'Ebou Dar’ın Rahad mahallesinde yaşayan Arad Domanlı bir yönlendirici. Tek Güç’le Şifa verebilir.',
    },
    lan: {
      bio: 'Malkier’in son kralı al’Akir ile kraliçesi el’Leanna’nın oğlu ve Yedi Kule’nin Lordu. Moiraine’in eski Muhafızı. Muhafız bağı şimdi Myrelle Berengari’dedir. Aieller ona Aan’allein der.',
    },
    myrelle: {
      name: 'Myrelle Berengari',
      aliases: ['Myrelle'],
      bio: 'Yeşil Ajah mensubu bir Aes Sedai. Lan’ın Muhafız bağını Moiraine’le yaptığı anlaşma uyarınca devralmıştır.',
    },
    'nuhel-dromand': {
      bio: 'Yeşil Ajah mensubu Myrelle Berengari’nin Muhafızlarından biri.',
    },
  },
  locations: [
    ...['mat', 'nalesean', 'setalle-anan', 'chel-vanin', 'olver'].map(id => [id, 'ebouDarWanderingWoman']),
    ...[...rahadSearchers, 'asra'].map(id => [id, 'ebouDarRahad']),
    ...['egwene', 'logain', 'gareth-bryne', 'chesa', 'siuan'].map(id => [id, 'altaraAesSedaiCamp', 'approximate']),
    ['talmanes', 'altaraRedHandMarch', 'reported', 'Birliğin Salidar ordusunu uzaktan takip ettiği belirtilir.',
      { retainReport: true }],
    ...['lan', 'myrelle', 'nisao-dachen', 'nuhel-dromand'].map(id => [id, 'altaraWoodlandMeeting', 'approximate']),
  ],
  mentions: ['merilille', 'rand', 'perrin', 'faile', 'loial', 'min', 'moiraine', 'sheriam', 'carlinya',
    'lelaine-akashi', 'romanda', 'delana', 'bair', 'melaine', 'amys', 'sorilea'],
};
