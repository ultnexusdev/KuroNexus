export default {
  title: 'Mızraklar',
  place: 'shaidoSevannaCamp',
  summary: 'Galina, Sevanna’nın kampına getirilir. Shaidolar geçitlerden farklı bölgelere dağılır.',
  facts: {
    galina: {
      bio: 'Kızıl Ajah’ın başındaki Aes Sedai ve Kara Ajah’ta Alviarin’in ardından gelen isim. Dumai Kuyuları’ndan sonra Shaidoların tutsağıdır.',
    },
  },
  locations: [
    ...['galina', 'sevanna', 'therava', 'rhiale', 'sammael', 'graendal']
      .map(id => [id, 'shaidoSevannaCamp', 'approximate']),
    ...['sevanna', 'rhiale'].map(id => [id, 'shaidoSeparatedByGateways']),
    ['sammael', 'sammaelAfterShaidoCamp'],
    ['graendal', 'graendalAfterShaidoCamp'],
  ],
  mentions: ['alviarin', 'siuan', 'desaine', 'rand', 'demandred', 'semirhage'],
};
