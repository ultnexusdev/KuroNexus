export default {
  title: 'Rüzgârlar Çanağı',
  place: 'ebouDarWindrunner',
  summary: 'Aviendha ve yanındakiler, aradıkları ter’angreal hakkında Deniz Halkı’na danışır.',
  facts: {
    nesta: {
      name: 'Nesta din Reas İki Ay',
      aliases: ['Nesta', 'Nesta din Reas Two Moons', 'Gemiler Hanımı'],
      bio: 'Deniz Halkı’nın Gemiler Hanımı ve en yüksek yetkiye sahip yöneticisi.',
    },
    'dorile-din-eiran': {
      name: 'Dorile din Eiran Uzun Tüy',
      aliases: ['Dorile', 'Dorile din Eiran Long Feather'],
      bio: 'Somarin klanının ve Rüzgârdakoşan gemisinin Rüzgârbulan’ı.',
    },
    baroc: {
      name: 'Baroc',
      bio: 'Deniz Halkı’nın silahlı gücünden sorumlu, Gemiler Hanımı Nesta’nın yanındaki komutan.',
    },
  },
  locations: [
    ...['aviendha', 'elayne', 'nynaeve', 'birgitte', 'nesta', 'dorile-din-eiran', 'baroc']
      .map(id => [id, 'ebouDarWindrunner']),
  ],
  mentions: ['egwene', 'nicola', 'areina', 'moghedien', 'mat', 'adeleas', 'vandene', 'merilille', 'amys', 'min'],
};
