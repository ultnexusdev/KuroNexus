export default {
  title: 'Amyrlin Makamı’na Oturdu',
  place: 'salidarAmyrlinStudy',
  summary: 'Egwene, Salidar’da Amyrlin olarak halka duyurulur ve ilk atamalarını yapar.',
  facts: {
    egwene: {
      bio: 'Bran ile Marin al’Vere’nin kızı ve bir Düşgören. Salidar’daki Aes Sedailerin Amyrlin’i olarak göreve başlar ve Sheriam’ı Vakayiname Muhafızı yapar.',
    },
    sheriam: {
      name: 'Sheriam Bayanar',
      aliases: ['Sheriam', 'Acemiler Hanımı', 'Vakayiname Muhafızı'],
      bio: 'Mavi Ajah mensubu Aes Sedai ve Beyaz Kule’nin eski Acemiler Hanımı. Egwene’in Vakayiname Muhafızı olarak görev yapar.',
    },
    nynaeve: {
      bio: 'Emond Meydanı’nın eski Hikmeti ve güçlü bir şifacı. Tek Güç’le kesilmiş bağı onarmayı keşfeder. Egwene onu Salidar’da Aes Sedai derecesine yükseltir.',
    },
    elayne: {
      bio: 'Morgase’ın kızı, Andor’un veliahtı ve ter’angreal yapabilen bir Tek Güç kullanıcısı. Salidar’da Aes Sedai derecesine yükseltilir. Birgitte onun Muhafızıdır.',
    },
    theodrin: {
      name: 'Theodrin Dabei',
      aliases: ['Theodrin'],
      bio: 'Salidar’da Egwene tarafından Aes Sedai derecesine yükseltilir. Kendi engelini aşmış bir yönlendiricidir ve Nynaeve’in eğitimine yardım etmiştir.',
    },
    faolain: {
      name: 'Faolain Orande',
      aliases: ['Faolain'],
      bio: 'Beyaz Kule’de eğitim görmüş bir Tek Güç kullanıcısı. Salidar’da Egwene tarafından Aes Sedai derecesine yükseltilir.',
    },
    chesa: {
      name: 'Chesa',
      bio: 'Egwene’in Salidar’da Amyrlin olarak göreve başladığında yanına verilen hizmetçisi.',
    },
    merana: {
      name: 'Merana',
      bio: 'Salidar’daki Aes Sedailerin Rand’a gönderdiği heyetin başındaki Aes Sedai.',
    },
    merilille: {
      name: 'Merilille',
      bio: 'Salidar’daki Aes Sedailerin Altara Kraliçesi Tylin’e gönderdiği elçi.',
    },
  },
  locations: [
    ['chesa', 'salidarAmyrlinRooms'],
    ['egwene', 'salidarOutsideLittleTower'],
    ['romanda', 'salidarOutsideLittleTower'],
    ['lelaine-akashi', 'salidarOutsideLittleTower'],
    ['egwene', 'salidarAmyrlinStudy'],
    ['sheriam', 'salidarAmyrlinStudy'],
    ['romanda', 'salidarAmyrlinStudy'],
    ['lelaine-akashi', 'salidarAmyrlinStudy'],
    ['elayne', 'salidarAmyrlinStudy'],
    ['nynaeve', 'salidarAmyrlinStudy'],
    ...['merana', 'min'].map(id => [
      id, 'salidarEmbassyEnRoute', 'reported', 'Salidar’da heyetin Caemlyn’e yaklaştığı aktarılır.',
      { retainReport: true },
    ]),
    ['merilille', 'ebouDar', 'reported', 'Ebou Dar’da Kraliçe Tylin’le ilgilendiği söylenir.', { retainReport: true }],
  ],
  mentions: [
    'anaiya', 'beonin', 'carlinya', 'morvrin', 'myrelle', 'theodrin', 'faolain', 'logain',
    'gareth-bryne', 'min', 'merana', 'merilille', 'tylin', 'rand', 'moiraine',
  ],
};
