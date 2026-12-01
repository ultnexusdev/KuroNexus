const atTheInn = [
  'perrin', 'faile', 'verin', 'gaul', 'bain', 'chiad', 'dav', 'ewin',
  'tam', 'abell', 'loial', 'alanna', 'alvere', 'alsbet', 'ihvon',
];

export default {
  title: 'Canlılarla İlgilenmek',
  place: 'inn',
  summary: 'Perrin Badeçay Hanı’na getirilir. Alanna onun yarasıyla ilgilenir.',
  facts: {},
  locations: [
    ...atTheInn.map(id => [id, 'inn']),
    ...['dannil-lewin', 'ban-al-seen'].map(id => [id, 'innYard']),
    ['lord-luc', 'village', 'reported', 'Verin, Luc’un önceki gün köyde olduğunu söyler. Bölüm sonundaki konumu bilinmiyor.'],
  ],
  mentions: ['kenley-ahan', 'bili-al-dai', 'haral'],
};
