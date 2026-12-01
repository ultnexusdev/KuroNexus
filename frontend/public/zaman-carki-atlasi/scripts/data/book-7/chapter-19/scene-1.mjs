export default {
  title: 'Elmaslar ve Yıldızlar',
  place: 'cairhienAesSedaiRooms',
  summary: 'Cadsuane Güneş Sarayı’nda Aes Sedailerle görüşür. Min daha sonra Rand’ın odasına gider.',
  facts: {
    cadsuane: {
      bio: 'Yeşil Ajah mensubu deneyimli bir Aes Sedai. Saidin’i yönlendirebilen erkeklerle karşılaşmalarıyla ün kazanmış, Logain ve Mazrim Taim’in yakalanmasına yardım etmiştir.',
    },
    'corele-hovian': {
      name: 'Corele Hovian', aliases: ['Corele'],
      bio: 'Sarı Ajah mensubu bir Aes Sedai. Cairhien’de Cadsuane’in yanında bulunur.',
    },
    daigian: {
      name: 'Daigian',
      bio: 'Beyaz Ajah mensubu bir Aes Sedai. Cairhien’de Cadsuane’in yanındaki Aes Sedailerden biridir.',
    },
    colavaere: {
      bio: 'Cairhien’in Saighan Hanesi’nden bir soylu. Kısa süre Güneş Tahtı’nda oturmuş ve unvanları elinden alınmıştır. Min, saraydaki odalarında öldüğünü bildirir.',
    },
  },
  locations: [
    ...['cadsuane', 'merana', 'annoura', 'edarra', 'kiruna-nachiman', 'bera-harkin', 'corele-hovian', 'daigian']
      .map(id => [id, 'cairhienAesSedaiRooms']),
    ['colavaere', 'cairhienColavaereRooms', 'reported', 'Min, Colavaere’in odalarında öldüğünü bildirir.', { retainReport: true }],
    ...['rand', 'min'].map(id => [id, 'cairhienSunPalaceQuarters']),
    ...['cadsuane', 'corele-hovian', 'daigian'].map(id => [id, 'cairhienCadsuaneDeparture']),
  ],
  mentions: ['seonid-traighan', 'masuri-sokawa', 'rafela-cindal', 'faeldrin-harella', 'verin', 'alanna', 'sorilea',
    'herid-fel', 'elayne', 'aviendha', 'elaida', 'logain', 'saldaea-false-dragon'],
};
