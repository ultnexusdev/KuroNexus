export default {
  title: 'Dostlar ve Düşmanlar',
  place: 'falDaraDungeon',
  summary: 'Rand çıkış ararken arkadaşlarını uzak tutmaya çalışıyor. Egwene onu zindana götürüyor ve Padan Fain’le konuşuyorlar.',
  facts: {
    masema: { name: 'Masema', bio: 'Fal Dara’da görevli Shienarlı asker.' },
    uno: { name: 'Uno', bio: 'Fal Dara’da görevli deneyimli bir Shienarlı asker.' },
    changu: { name: 'Changu', bio: 'Fal Dara zindanının muhafızı.' },
    nidao: { name: 'Nidao', bio: 'Changu’yla birlikte Fal Dara zindanında görev yapan muhafız.' },
  },
  locations: [
    ['rand', 'falDaraDungeon'], ['egwene', 'falDaraDungeon'], ['peddler', 'falDaraDungeon'],
    ['changu', 'falDaraDungeon'], ['nidao', 'falDaraDungeon'],
    ['ragan', 'falDaraSallyGate'], ['masema', 'falDaraSallyGate'],
    ['mat', 'falDara'], ['perrin', 'falDara'], ['loial', 'falDara'],
  ],
  mentions: ['uno', 'moiraine', 'lan', 'thom', 'elansu', 'nynaeve', 'mordeth'],
};
