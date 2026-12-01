export default {
  title: 'Tsofu Yurdu',
  place: 'tsofuInterior',
  summary: 'Cairhien’den çıkan grup Tsofu Yurdu’na ulaşır. Ogierler, yolcularla Aiel kadınları arasında çatışma çıkmasını önler.',
  facts: {
    erith: { name: 'Erith', bio: 'Tsofu Yurdu’ndan bir Ogier. Iva’nın kızı ve Alar’ın torunu.' },
    iva: { name: 'Iva', bio: 'Tsofu Yurdu’ndan bir Ogier. Alar’ın kızı ve Erith’in annesi.' },
    alar: { name: 'İhtiyar Alar', aliases: ['Alar'], bio: 'Tsofu’nun Ogier ihtiyarlarından biri. Iva’nın annesi ve Erith’in büyükannesi.' },
    dalar: { name: 'Dalar', bio: 'Uzun yıllar Deniz Halkı arasında, Ogier yurdundan uzakta yaşamış bir Ogier.' },
    rhian: { name: 'Rhian', bio: 'Tsofu Yurdu’na gelen Aiel savaşçılarının önderi.' },
    juin: { name: 'Juin', bio: 'Tsofu Yurdu’ndan yaşlı bir Ogier. Lacel’in oğlu ve Laud’un torunu.' },
    lacel: { name: 'Lacel', bio: 'Tsofulu Ogier Juin’in babası ve Laud’un oğlu.' },
    laud: { name: 'Laud', bio: 'Tsofulu Ogier Juin’in büyükbabası ve Lacel’in babası.' },
  },
  locations: [
    ...['rand', 'mat', 'perrin', 'verin', 'loial', 'hurin', 'ingtar', 'erith', 'rhian', 'juin'].map(id => [id, 'tsofuInterior']),
    ...['uno', 'ragan', 'masema'].map(id => [id, 'tsofuBorder']),
  ],
  mentions: ['iva', 'alar', 'dalar', 'lacel', 'laud', 'urien'],
};
