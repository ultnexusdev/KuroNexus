export default {
  title: 'Kurtuluş',
  place: 'afterRescueCamp',
  summary: 'Lan esirleri çadırdan çıkarıyor. Nynaeve atlarla dönünce grup uzaklaşıp kamp kuruyor.',
  facts: {
    lan: { name: 'Lan Mandragoran', aliases: ['Lan', 'Andra', 'al’Lan Mandragoran', 'Yedi Kule’nin Lordu'], bio: 'Moiraine’in Muhafızı. Malkier kökenli bir savaşçı ve Yedi Kule’nin Lordu.' }
  },
  locations: [
    ['perrin', 'afterRescueCamp', 'approximate'], ['egwene', 'afterRescueCamp', 'approximate'],
    ['lan', 'afterRescueCamp', 'approximate'], ['nynaeve', 'afterRescueCamp', 'approximate'],
    ['moiraine', 'afterRescueCamp', 'approximate'], ['jaret-byar', 'whitecloakCamp', 'approximate', 'Lan onu esirlerin çadırında etkisiz hâle getiriyor.'],
  ],
  mentions: ['elyas', 'dapple'],
};
