const group = ['nynaeve', 'elayne', 'egeanin', 'amathera', 'juilin-sandar', 'bayle-domon', 'thom', 'rendra'];

export default {
  title: 'Derinlerde',
  place: 'tanchicoThreePlumCourt',
  summary: 'Grup Panarch’ın Sarayı’ndan ayrılıp Üç Erik Sarayı’na döner.',
  facts: {
    amathera: {
      aliases: ['Thera'],
      bio: 'Tarabon Panarch’ı. Tanchico’da gizlenirken Thera adını kullanır.',
    },
  },
  locations: [
    ...['liandrin', 'rianna-andomeran'].map(id => [id, 'tanchicoPanarchPalace']),
    ...group.map(id => [id, 'tanchicoThreePlumCourt']),
  ],
  mentions: ['andric', 'moghedien', 'lan'],
};
