export default {
  title: 'Teknenin Peşinde',
  place: 'ailhuinHouse',
  summary: 'Hızlı Tear’a yanaşır. Egwene, Nynaeve ve Elayne şehirde kalacak bir yer bulur.',
  facts: {
    egwene: { aliases: ['Egwene', 'Egwene al’Vere', 'Tuli', 'Joslyn'] },
    nynaeve: { aliases: ['Nynaeve', 'Nynaeve al’Meara', 'Hikmet', 'Maryim'] },
    elayne: { aliases: ['Elayne', 'Elayne Trakand', 'Andor’un veliahtı', 'Caryla'] },
    canin: { name: 'Kaptan Canin', aliases: ['Canin'], bio: 'Erinin Nehri’nde yolcu taşıyan Hızlı’nın kaptanı.' },
    atuan: { name: 'Atuan Sedai', aliases: ['Atuan'], bio: 'Beyaz Kule’ye bağlı bir Aes Sedai.' },
    'ailhuin-guenna': { name: 'Ailhuin Guenna', aliases: ['Ailhuin', 'Guenna Ana', 'Mother Guenna'], bio: 'Tear’da şifalı otlar ve ilaçlarla uğraşan bir Bilge Kadın.' },
    'leuese-mulan': { name: 'Leuese Mulan', aliases: ['Leuese'], bio: 'Tearlı bir balıkçı. Ejderin Parmakları’nda bulduğu cuendillar kaplarla tanınır.' },
    'juilin-sandar': { name: 'Juilin Sandar', aliases: ['Juilin', 'Sandar'], bio: 'Tear’ın tanınmış hırsız avcılarından biri.' },
  },
  locations: [
    ['canin', 'tearDocks'],
    ...['egwene', 'nynaeve', 'elayne', 'ailhuin-guenna'].map(id => [id, 'ailhuinHouse']),
  ],
  mentions: ['atuan', 'leuese-mulan', 'juilin-sandar', 'liandrin', 'hurin', 'moiraine', 'rand', 'mat', 'perrin', 'haral', 'baalzamon'],
};
