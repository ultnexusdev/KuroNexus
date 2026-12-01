export default {
  title: 'Aleve Mühürlü',
  place: 'towerAmyrlinQuarters',
  summary: 'Dumai Kuyuları’nın haberi Beyaz Kule’ye ulaşır. Elaida, Seaine’le gizli bir görüşme yapar.',
  facts: {
    'covarla-baldene': {
      name: 'Covarla Baldene', aliases: ['Covarla'],
      bio: 'Kırmızı Ajah mensubu bir Aes Sedai. Beyaz Kule’nin Cairhien heyetinin Dumai Kuyuları’ndan dönebilen üyelerinden biri.',
    },
    'seaine-herimon': {
      bio: 'Beyaz Ajah’ın Kule Meclisi’ndeki temsilcisi. Siuan Sanche’ı Amyrlinliğe önermiştir ve Kule bölündüğünde Tar Valon’da kalmıştır.',
    },
    pevara: {
      name: 'Pevara',
      bio: 'Kırmızı Ajah’ın Kule Meclisi’ndeki temsilcilerinden biri. Seaine’in çömezlik yıllarından arkadaşıdır. Ailesini Karanlıkdostları öldürmüştür.',
    },
    'talene-minly': {
      name: 'Talene Minly', aliases: ['Talene'],
      bio: 'Yeşil Ajah mensubu bir Aes Sedai. Seaine’in Kule yıllarından eski arkadaşıdır.',
    },
  },
  locations: [
    ...['elaida', 'alviarin', 'covarla-baldene'].map(id => [id, 'towerAmyrlinQuarters']),
    ['alviarin', 'tarValon'],
    ...['elaida', 'seaine-herimon'].map(id => [id, 'towerSeaineQuarters']),
    ['talene-minly', 'tarValon'],
    ...['seaine-herimon', 'pevara'].map(id => [id, 'towerPevaraQuarters']),
    ['gawyn', 'tarValonOutsideGates', 'reported',
      'Covarla, Gawyn ve Gençler’in heyete dönüş yolunda eşlik ettiğini bildirir. Şehre girişleri doğrulanmaz.', { retainReport: true }],
  ],
  mentions: ['galina', 'toveine', 'mesaana', 'siuan', 'logain', 'rand', 'egwene', 'sheriam', 'lelaine-akashi', 'romanda'],
};
