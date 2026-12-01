const defenders = [
  'perrin', 'faile', 'alanna', 'verin', 'tomas', 'ihvon', 'jon', 'bain', 'chiad',
  'bran', 'tam', 'abell', 'cenn', 'dannil-lewin', 'ban-al-seen',
];

export default {
  title: 'Fırtına Patlarken',
  place: 'emondWestDefense',
  summary: 'Perrin ve köylüler Emond Meydanı’nın batı tarafındaki savunmaya katılır.',
  facts: {},
  locations: [
    ['alvere', 'inn'],
    ...['loial', 'gaul'].map(id => [
      id, 'westwood', 'reported', 'Faile, gün doğumunda Batıormanı’na doğru ayrıldıklarını bildirir. Yol Kapısı’na varış görülmez.',
      { retainReport: true },
    ]),
    ...defenders.map(id => [id, 'emondWestDefense']),
  ],
  mentions: ['wil-al-seen'],
};
