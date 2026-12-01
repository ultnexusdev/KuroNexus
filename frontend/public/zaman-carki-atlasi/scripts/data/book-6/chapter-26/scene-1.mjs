export default {
  title: 'Bağlantılar',
  place: 'caemlynRandRooms',
  summary: 'Rand süvari talimini izler, ardından Caemlyn sarayına dönüp Elenia’yla görüşür.',
  facts: {
    ishara: {
      name: 'Ishara',
      kind: 'history',
      bio: 'Andor’un ilk kraliçesi. Endara Casalain’in kızı ve Artur Şahinkanadı’nın komutanı Souran Maravaile’in eşidir.',
    },
    'souran-maravaile': {
      name: 'Souran Maravaile',
      aliases: ['Souran'],
      kind: 'history',
      bio: 'Artur Şahinkanadı’nın komutanı ve Andor’un ilk kraliçesi Ishara’nın eşi.',
    },
    deira: {
      name: 'Deira Bashere',
      aliases: ['Deira'],
      bio: 'Davram Bashere’nin eşi ve Faile’in annesi.',
    },
    ilyena: {
      name: 'Ilyena Therin Moerelle',
      aliases: ['Ilyena'],
      bio: 'Efsaneler Çağı’nda Lews Therin’in eşi.',
    },
  },
  locations: [
    ['rand', 'caemlynCavalryGround', 'approximate'],
    ['davram-bashere', 'caemlynCavalryGround', 'approximate'],
    ['deira', 'caemlynCavalryGround', 'approximate'],
    ['nandera', 'caemlynCavalryGround', 'approximate'],
    ['rand', 'caemlynRandRooms'],
    ['elenia', 'caemlynRandRooms'],
    ['nandera', 'caemlynRandRooms'],
    ['reene-harfor', 'caemlynPalace'],
  ],
  mentions: [
    'alanna', 'sulin', 'lews-therin', 'liah', 'dailin', 'pedron-niall', 'ilyena', 'artur',
    'ishara', 'souran-maravaile', 'morgase', 'tigraine', 'elayne', 'dyelin', 'aviendha',
  ],
};
