export default {
  title: 'Ghenjei Kulesi’ne',
  place: 'manetherenCamp',
  summary: 'Yolcular Manetheren Yol Kapısı yakınında kamp kurar. Perrin, Ghenjei Kulesi’ni kurt düşünde görür.',
  facts: {
    slayer: {
      name: 'Katil',
      aliases: ['Slayer'],
      kind: 'lore',
      bio: 'Çekirge’nin Katil adını verdiği, kurt düşüne bedeniyle girebilen bir adam. Gerçek kimliği henüz bilinmiyor.',
    },
    hopper: {
      aliases: ['Çekirge'],
      bio: 'Elyas’ın sürüsünden bir kurt. Perrin’in kurt düşündeki rehberidir. Türkçe baskıda Çekirge adıyla geçer.',
    },
    bair: { bio: 'Shaarad Aiellerinin en yaşlı Bilgesi. Tel’aran’rhiod’da gezebilen bir Düşgören.' },
  },
  locations: ['perrin', 'gaul', 'faile', 'loial', 'bain', 'chiad'].map(id => [id, 'manetherenCamp', 'approximate']),
  mentions: ['slayer', 'hopper', 'rand', 'nynaeve', 'elayne', 'mat', 'egwene', 'elyas', 'rhuarc', 'bair'],
};
