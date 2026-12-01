const guests = ['rand', 'mat', 'aviendha', 'rhuarc', 'amys', 'lian-aiel', 'moiraine', 'lan', 'egwene', 'bair', 'melaine', 'seana'];

export default {
  title: 'Soğuk Kayalar Mezrası',
  place: 'coldRocksLianHouse',
  summary: 'Rand ve yanındakiler Soğuk Kayalar Mezrası’na girer. Lian onları evinde ağırlar.',
  facts: {
    sevanna: { name: 'Sevanna', bio: 'Shaido Aiellerinden bir kadın ve eski klan şefi Suladric’in dul eşi.' },
  },
  locations: [
    ...guests.map(id => [id, 'coldRocksLianHouse']),
    ['heirn', 'coldRocksHold'],
    ['couladin', 'coldRocksShaidoCamp', 'approximate', 'Mezranın girişinden öfkeyle ayrılır. Son gözlem giriş ve Shaido kampı çevresindedir.'],
  ],
  mentions: ['sevanna', 'elayne', 'min'],
};
