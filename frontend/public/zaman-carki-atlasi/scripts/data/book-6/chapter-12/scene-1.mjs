export default {
  title: 'Sorular ve Yanıtlar',
  place: 'salidarCouncil',
  summary: 'Tarna Feir Salidar’daki Aes Sedailerle görüşür. Nynaeve toplantının bir bölümünü duyar.',
  facts: {
    delana: {
      name: 'Delana',
      bio: 'Salidar’daki Aes Sedailerin meclisinde Gri Ajah’ı temsil eden Aes Sedai.',
    },
  },
  locations: [
    ['moghedien', 'salidarPrivateRoom'],
    ['elayne', 'salidarClassroom'],
    ['gareth-bryne', 'salidarOutsideLittleTower'],
    ...['birgitte', 'areina', 'nicola', 'delana', 'janya-frende'].map(id => [id, 'salidar']),
    ...['tarna-feir', 'sheriam', 'anaiya', 'beonin', 'carlinya', 'morvrin', 'myrelle'].map(id => [id, 'salidarCouncil']),
    ...['nynaeve', 'theodrin'].map(id => [id, 'salidarTheodrinHouse']),
  ],
  mentions: ['semirhage', 'elaida', 'thom', 'juilin-sandar', 'uno', 'rand'],
};
