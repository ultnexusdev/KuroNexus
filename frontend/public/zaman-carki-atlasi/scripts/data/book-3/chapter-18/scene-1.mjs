export default {
  title: 'Şifa',
  place: 'towerHealingChamber',
  summary: 'Beyaz Kule’nin altındaki bir odada Mat ve şifa çemberindeki Aes Sedai görülür.',
  facts: {
    brendas: { name: 'Brendas', aliases: ['Brendas Sedai'], bio: 'Beyaz Ajah mensubu bir Aes Sedai.' },
    mat: { bio: 'Abell Cauthon’un oğlu ve Rand ile Perrin’in çocukluk arkadaşı olan bir İki Nehirli. Shadar Logoth hançeriyle arasındaki bağ kopmuştur.' },
  },
  locations: [
    ...['mat', 'siuan', 'leane', 'verin', 'serafelle', 'alanna', 'anaiya', 'brendas', 'sheriam', 'egwene', 'nynaeve', 'elayne'].map(id => [
      id, 'towerHealingChamber',
    ]),
  ],
  mentions: [],
};
