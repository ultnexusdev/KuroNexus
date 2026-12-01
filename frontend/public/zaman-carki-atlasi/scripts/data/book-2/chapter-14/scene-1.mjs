const huntingParty = ['perrin', 'mat', 'ingtar', 'uno', 'ragan', 'masema', 'verin'];

export default {
  title: 'Kurtkardeş',
  place: 'hardanHuntTrail',
  summary: 'Ingtar’ın grubu kaybolan üç yol arkadaşını arıyor. Perrin, kurtlardan aldığı bilgiyle aramaya yeni bir yön veriyor.',
  facts: {
    perrin: { aliases: ['Perrin', 'Genç Boğa', 'Young Bull'], bio: 'İki Nehirli demirci çırağı ve Kurtkardeş. Kurtlar ona Genç Boğa adını verir.' },
    elyas: { aliases: ['Elyas', 'Uzun Diş', 'Long Tooth'], bio: 'Kurtlarla iletişim kurabilen eski bir Muhafız. Kurtlar ona Uzun Diş adını verir.' }
  },
  locations: [
    ...huntingParty.map(id => [id, 'hardanHuntTrail', 'approximate'])
  ],
  mentions: ['rand', 'loial', 'hurin', 'elyas', 'egwene', 'peddler', 'moiraine'],
};
