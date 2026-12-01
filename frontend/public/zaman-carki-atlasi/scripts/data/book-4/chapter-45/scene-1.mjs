const atTheInn = [
  'aram', 'ila', 'alanna', 'alvere', 'natti-cauthon', 'bodewhin-cauthon', 'eldrin-cauthon',
];
const byTheSouthRoad = ['raen', 'alsbet', 'daise', 'cenn', 'wit', 'haral'];

export default {
  title: 'Tenekecinin Kılıcı',
  place: 'emondNorthEntrance',
  summary: 'Gezginler güneyden Emond Meydanı’na gelir. Daha sonra Beyazpelerinler kuzey girişinden köye girer.',
  redirects: { ordeith: 'peddler' },
  facts: {
    peddler: {
      aliases: ['Fain', 'Çerçi', 'Seyyar satıcı', 'Ordeith', 'Ordeith Efendi'],
      bio: 'İki Nehir’in eski çerçisi ve bir Karanlıkdostu. Beyazpelerinlerin yanında Ordeith adını kullanır. Moiraine’e göre benliği Mordeth’inkiyle kaynaşmıştır.',
    },
    aram: { bio: 'Raen ile Ila’nın torunu olan bir Tuatha’an. Yaprak Yolu’nu bırakıp kılıç kuşanır ve Perrin’e bağlılık yemini eder.' },
  },
  locations: [
    ...byTheSouthRoad.map(id => [id, 'emondOldRoadEntrance']),
    ...atTheInn.map(id => [id, 'inn']),
    ...['perrin', 'faile', 'lord-luc', 'bran', 'dain-bornhald', 'jaret-byar'].map(id => [id, 'emondNorthEntrance']),
    ...['dannil-lewin', 'ban-al-seen'].map(id => [id, 'village']),
  ],
  mentions: ['loial', 'gaul', 'tam', 'morgase', 'geofram', 'peddler'],
};
