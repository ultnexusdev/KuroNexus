export default {
  title: 'Cairhien',
  place: 'dragonwallInn',
  summary: 'Rand’ın grubu Cairhien’e ulaşır. Rand şehirde eski bir yol arkadaşıyla karşılaşır.',
  facts: {
    'asan-sandair': { name: 'Asan Sandair', aliases: ['Sandair'], bio: 'Cairhien’in şehir kapısında görevli subay.' },
    cuale: { name: 'Cuale', bio: 'Cairhien’deki Ejderduvarı Savunucusu Hanı’nın işletmecisi.' },
  },
  locations: [
    ['rand', 'cairhienStreet'], ['thom', 'cairhienStreet'],
    ...['loial', 'hurin', 'cuale'].map(id => [id, 'dragonwallInn']),
    ['elricain-tavolin', 'cairhienGate'], ['asan-sandair', 'cairhienGate'],
  ],
  mentions: ['haman', 'galldrian', 'selene', 'ingtar', 'mat', 'perrin', 'moiraine', 'bayle-domon'],
};
