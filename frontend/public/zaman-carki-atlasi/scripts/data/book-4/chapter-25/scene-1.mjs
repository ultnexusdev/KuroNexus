export default {
  title: 'Mızrağa Giden Yol',
  place: 'rhuideanColumns',
  summary: 'Rand cam sütunların arasında Aiel geçmişinden sahneler görür. Muradin de sütunlardadır.',
  facts: {
    mandein: { name: 'Mandein', kind: 'history', bio: 'Aiel boy şeflerinden biri. Jenn Aiellerinin Rhuidean’da buluştuğu şefler arasındadır.' },
    rhodric: { name: 'Rhodric', kind: 'history', bio: 'Jeordam’ın soyundan gelen ve Aiellerin Dünyanın Omurgası’nı geçiş döneminde yaşamış Aiel savaşçısı.' },
    jeordam: { name: 'Jeordam', kind: 'history', bio: 'Lewin’in oğlu ve Rhodric’in atası olan Aiel savaşçısı.' },
    morin: { name: 'Morin', kind: 'history', bio: 'Jenn Aiellerinden gelen, mızrak taşıyan ilk Aiel kadınlarından biri.' },
    lewin: { name: 'Lewin', kind: 'history', bio: 'Da’shain Aiellerinden gelen ve onlardan ayrılan ilk Aiel savaşçılarından biri. Jeordam’ın babasıdır.' },
    'aiel-adan': { name: 'Adan', kind: 'history', bio: 'Yaprak Yolu’na bağlı bir Da’shain Aieli ve Lewin’in atası.' },
  },
  locations: ['rand', 'muradin'].map(id => [id, 'rhuideanColumns']),
  mentions: [],
};
