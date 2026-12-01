export default {
  title: 'Görünüş Aldatır',
  place: 'blackHillsMonument',
  summary: 'Sınırboyları’nın dört hükümdarı Kara Tepeler’de buluşur. Cairhien çevresinde Verin, Beyaz Kule’nin tutsaklarını sorgular.',
  facts: {
    ethenielle: {
      name: 'Kraliçe Ethenielle', aliases: ['Ethenielle'],
      bio: 'Sınırboyları’ndaki Kandor’un kraliçesi. Sınırboyları’nın diğer üç hükümdarıyla Kara Tepeler’de bir araya gelir.',
    },
    'paitar-nachiman': {
      name: 'Kral Paitar Nachiman', aliases: ['Paitar', 'Paitar Nachiman'],
      bio: 'Arafel kralı, Kiruna Nachiman’ın ağabeyi ve Menuki’nin eşi.',
    },
    easar: { name: 'Kral Easar Togita', aliases: ['Easar', 'Kral Easar', 'Easar Togita'] },
    tenobia: { name: 'Kraliçe Tenobia Kazadi', aliases: ['Tenobia', 'Kraliçe Tenobia', 'Tenobia Kazadi'] },
    verin: {
      bio: 'Far Madding’de büyümüş Kahverengi Ajah mensubu bir Aes Sedai. Tek Güç’le zihni etkilemeye yarayan kendine özgü bir örgü geliştirmiştir.',
    },
    'turanna-norill': {
      name: 'Turanna Norill', aliases: ['Turanna'],
      bio: 'Beyaz Ajah mensubu, Dumai Kuyuları’ndan sonra Aiellerin gözetimine giren Aes Sedailerden biri.',
    },
    'irgain-fatamed': {
      name: 'Irgain Fatamed', aliases: ['Irgain'],
      bio: 'Yeşil Ajah mensubu bir Aes Sedai. Dumai Kuyuları’nda Rand tarafından Tek Güç’le bağı kesilen üç Aes Sedaiden biridir.',
    },
    moridin: {
      bio: 'Gerçek Güç’ü kullanabilen, Gölge’ye bağlı bir adam. Biri Moghedien’e ait iki zihin tuzağı taşır. Efsaneler Çağı’nın sha’rah oyununu bilir.',
    },
  },
  locations: [
    ...['ethenielle', 'paitar-nachiman', 'easar', 'agelmar', 'tenobia'].map(id => [id, 'blackHillsMonument', 'approximate']),
    ...['verin', 'turanna-norill', 'coiren', 'sarene-nemdahl', 'beldeine', 'irgain-fatamed']
      .map(id => [id, 'cairhienAielPrisoners', 'approximate']),
    ['katerine', 'katerineAfterEscape', 'reported', 'Aiel kampından kaçtığı Verin’e bildirilir.', { retainReport: true }],
    ['moridin', 'moridinSharahRoom'],
  ],
  mentions: ['rand', 'davram-bashere', 'kiruna-nachiman', 'sorilea', 'amys', 'tomas', 'cadsuane'],
};
