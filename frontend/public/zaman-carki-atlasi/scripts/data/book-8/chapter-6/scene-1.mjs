import { entourage } from '../chapter-1/scene-1.mjs';

export default {
  title: 'İplikler',
  place: 'andorTrakandEstate',
  summary: 'Elayne’in grubu Kandaş çiftliğinden geçitle Andor’a ulaşır. Çiftlik tarafında Seanchan keşif birliği görülür.',
  facts: {
    chulein: {
      name: 'Chulein',
      bio: 'Seanchan ordusunda raken’le keşif yapan bir morat’raken. Kandaş çiftliği çevresindeki patlamayı gören keşif birliğindedir.',
    },
  },
  locations: [
    ...['elayne', 'aviendha', 'birgitte', 'lan', 'nynaeve', 'alise', 'caire-din-gelyn', 'renaile-din-calon',
      'careane-fransi', 'ispan'].map(id => [id, 'kinFarm', 'approximate']),
    ...[...entourage, 'alise', 'berowin', 'garenia', 'talaan', 'caire-din-gelyn', 'tebreille-din-gelyn']
      .map(id => [id, 'andorTrakandEstate', 'approximate']),
    ['chulein', 'kinFarmGateway', 'approximate'],
    ['suroth', 'surothAmadorEbouDarRoute', 'reported', 'Chulein, Suroth’un Ebou Dar’a doğru Amador’dan yola çıktığını bilir.', { retainReport: true }],
  ],
  mentions: ['gareth-bryne'],
};
