export default {
  title: 'Bugün, Bu Yer',
  place: 'cairhienEastTower',
  summary: 'Rand ile yanındakiler gözlem kulesine çıkar. Mat, Cairhien çevresindeki birliklerle buluşur.',
  facts: {
    melanril: {
      name: 'Melanril',
      bio: 'Tear’ın Asegora Hanesi’nden bir soylu. Cairhien çarpışmasında Tearlı kuvvetlerden birine komuta eder.',
    },
    daerid: { name: 'Daerid', bio: 'Cairhienli mızraklı piyadelerin komutanı.' },
    talmanes: { name: 'Talmanes', bio: 'Cairhien’in Delovinde Hanesi’nden bir soylu ve atlı birlik komutanı.' },
  },
  locations: [
    ['lan', 'cairhienEastRandTent', 'approximate'],
    ...['rand', 'egwene', 'aviendha', 'sulin'].map(id => [id, 'cairhienEastTower', 'approximate']),
    ...['mat', 'estean', 'melanril', 'daerid', 'talmanes'].map(id => [id, 'cairhienMatLines', 'approximate']),
    ['weiramon', 'enRouteToTear', 'reported', 'Melanril, Rand’ın Weiramon’u Tear’a geri gönderdiğini söyler. Varışı gösterilmez.', { retainReport: true }],
  ],
  mentions: ['bael', 'melaine', 'moiraine', 'couladin', 'amys', 'bair', 'sorilea', 'ilyena', 'melindhra', 'kin-tovere'],
};
