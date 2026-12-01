export default {
  title: 'Adanmışlar',
  place: 'rhuideanMistEdge',
  summary: 'Rand, cam sütunlardaki geçmiş sahnelerinden çıkar. Bölüm sonunda Mat ile Rhuidean’ın dışındadır.',
  facts: {
    'aiel-adan': { bio: 'Yaprak Yolu’na bağlı bir Da’shain Aiel önderi. Jonai’ın oğlu ve Lewin’in atasıdır.' },
    sulwin: { name: 'Sulwin', kind: 'history', bio: 'Da’shain Aiellerinden, Yaprak Yolu’na bağlı kalan ayrı bir grubun önderi.' },
    jonai: { name: 'Jonai', kind: 'history', bio: 'Kırılış sırasında Da’shain Aiellerine önderlik eden bir Aiel. Coumin’in oğlu ve Adan’ın babasıdır.' },
    coumin: { name: 'Coumin', kind: 'history', bio: 'Gölge Savaşı’nın son günlerinde yaşamış bir Da’shain Aieli ve Jonai’ın babası.' },
    charn: { name: 'Charn', kind: 'history', bio: 'Efsaneler Çağı’nda Mierin Sedai’nin hizmetinde olan bir Da’shain Aieli.' },
    solinda: { name: 'Solinda Sedai', aliases: ['Solinda'], kind: 'history', bio: 'Kırılış sırasında Tek Güç’e ait nesneleri Da’shain Aiellerine emanet eden Aes Sedailerden biri.' },
    deindre: { name: 'Deindre Sedai', aliases: ['Deindre'], kind: 'history', bio: 'Efsaneler Çağı’nın sonlarında, Kehanet yeteneğiyle bilinen bir Aes Sedai.' },
    mierin: { name: 'Mierin Sedai', aliases: ['Mierin'], kind: 'history', bio: 'Efsaneler Çağı’nda Beidomon ile Tek Güç için yeni bir kaynak araştıran Aes Sedai.' },
    beidomon: { name: 'Beidomon', kind: 'history', bio: 'Efsaneler Çağı’nda Mierin Sedai ile Tek Güç üzerine çalışan Aes Sedai.' },
    'green-man': {
      aliases: ['Green Man', 'Someshta'],
      bio: 'Someshta, Efsaneler Çağı’ndan kalma bir Nym’dir. Yeşil Adam adıyla bilinen Dünyanın Gözü’nün koruyucusudur.',
    },
    mat: { bio: 'Abell Cauthon’un oğlu, değnek dövüşünde usta ve zar oyunlarında olağanüstü şanslı bir İki Nehirli. Valere Borusu’yla bağı vardır. Tilki başlı gümüş madalyon ve Kadim Lisan yazılı, kuzgun işlemeli bir mızrak taşır.' },
  },
  locations: [
    ['muradin', 'rhuideanColumns', 'confirmed', 'Sütunlar arasındaki son gözlem. Bölümün sonunda nerede olduğu bilinmiyor.'],
    ...['rand', 'mat'].map(id => [id, 'rhuideanMistEdge', 'approximate']),
  ],
  mentions: ['green-man', 'lanfear', 'ishamael', 'lews-therin', 'dark', 'moiraine'],
};
