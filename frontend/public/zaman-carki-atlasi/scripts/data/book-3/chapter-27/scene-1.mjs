export default {
  title: 'Tel’aran’rhiod',
  place: 'egweneTowerRoom',
  summary: 'Egwene, Beyaz Kule’deki odasındayken Düşler Dünyası’na girer.',
  facts: {
    silvie: { name: 'Silvie', kind: 'lore', bio: 'Düşler Dünyası’nda kendini Silvie adıyla tanıtan yaşlı kadın.' },
  },
  locations: [
    ...['verin', 'elaida', 'alanna', 'anaiya', 'sheriam'].map(id => [id, 'towerKitchens']),
    ...['egwene', 'nynaeve', 'elayne'].map(id => [id, 'egweneTowerRoom']),
  ],
  mentions: ['rand', 'perrin', 'hopper', 'corianin', 'silvie', 'ishamael', 'dark', 'morgase', 'gareth-bryne'],
};
