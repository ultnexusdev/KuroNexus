export default {
  title: 'Mızrağın Kızları',
  place: 'jureneEastBank',
  summary: 'Egwene ve arkadaşları Erinin kıyısında bir grup Aiel’le karşılaşır.',
  facts: {
    aviendha: { name: 'Aviendha', bio: 'Taardad Aiellerinin Dokuz Vadi boyundan bir Mızrağın Kızı.' },
    bain: { name: 'Bain', bio: 'Shaarad Aiellerinin Kara Kaya boyundan bir Mızrağın Kızı. Chiad’la birinci kız kardeş bağı kurmuştur.' },
    chiad: { name: 'Chiad', bio: 'Goshien Aiellerinin Taşlı Irmak boyundan bir Mızrağın Kızı. Bain’le birinci kız kardeş bağı kurmuştur.' },
    jolien: { name: 'Jolien', bio: 'Nakai Aiellerinin Tuzla boyundan bir Mızrağın Kızı.' },
    dailin: { name: 'Dailin', bio: 'Aviendha’yla aynı boy ve klandan bir Aiel Mızrak Kızı.' },
  },
  locations: ['egwene', 'elayne', 'nynaeve', 'aviendha', 'bain', 'chiad', 'jolien', 'dailin'].map(id => [
    id, 'jureneEastBank', 'approximate',
  ]),
  mentions: [],
};
