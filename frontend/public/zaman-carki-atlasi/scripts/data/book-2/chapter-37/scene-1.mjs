export default {
  title: 'Olabilecek Olan',
  place: 'tomanPortalArea',
  summary: 'Yolcular Geçit Taşı’yla Toman Burnu’na ulaşır. Geçişte başka hayatların görüntülerini görürler.',
  facts: {},
  locations: [
    ...['rand', 'mat', 'perrin', 'verin', 'loial', 'hurin', 'ingtar', 'uno', 'ragan', 'masema'].map(id => [
      id, 'tomanPortalArea', 'approximate',
    ]),
    ['alar', 'tsofuPortalApproach', 'approximate'],
    ['juin', 'tsofuPortalApproach', 'approximate'],
  ],
  mentions: ['selene', 'serafelle', 'lews-therin'],
};
