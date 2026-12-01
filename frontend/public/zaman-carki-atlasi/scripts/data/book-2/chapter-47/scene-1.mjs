export default {
  title: 'Mezar Çağrıma Engel Değil',
  place: 'falmeBattlefield',
  summary: 'Falme dışında, Seanchan ve Beyazpelerin kuvvetleri karşı karşıya gelir.',
  facts: {
    artur: { kind: 'person', bio: 'Batı Toprakları’nın büyük bölümünü birleştirmiş eski hükümdar ve Valere Borusu Kahramanları’nın önderi.' },
    rogosh: { kind: 'person', bio: 'Talmourlu efsane kahramanı. Valere Borusu Kahramanları’ndan biridir.' },
    gaidal: { kind: 'person', bio: 'Kılıç ustalığıyla anılan savaşçı ve Valere Borusu Kahramanları’ndan biri.' },
    birgitte: { name: 'Birgitte', bio: 'Yayıyla tanınan efsanevi okçu ve Valere Borusu Kahramanları’ndan biri.' },
    mikel: { name: 'Temiz Yürekli Mikel', aliases: ['Mikel', 'Mikel of the Pure Heart'], bio: 'Valere Borusu Kahramanları arasında anılan efsane kahramanı.' },
    paedrig: { name: 'Barışçı Paedrig', aliases: ['Paedrig', 'Paedrig the Peacemaker'], bio: 'Valere Borusu Kahramanları arasında anılan efsane kahramanı.' },
    otarin: { name: 'Otarin', bio: 'Valere Borusu Kahramanları arasında anılan efsane kahramanı.' },
  },
  locations: [
    ...['rand', 'mat', 'perrin', 'hurin', 'geofram', 'artur', 'rogosh', 'gaidal', 'birgitte', 'mikel', 'paedrig', 'otarin'].map(id => [
      id, 'falmeBattlefield', 'approximate',
    ]),
    ['bayle-domon', 'falmeHarbor'],
    ['rand', 'falmeSky'],
    ['baalzamon', 'falmeSky'],
  ],
  mentions: ['egwene', 'ingtar', 'lan', 'lews-therin'],
};
