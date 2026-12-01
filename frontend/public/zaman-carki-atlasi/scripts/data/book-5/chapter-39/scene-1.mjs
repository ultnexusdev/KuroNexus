const visitors = ['nynaeve', 'uno', 'ragan'];

export default {
  title: 'Samara’da Karşılaşmalar',
  place: 'samaraProphetHouse',
  summary: 'Nynaeve ve Uno, Samara’da Ragan’la karşılaşır ve Masema’nın kaldığı eve gider.',
  facts: {
    alliandre: {
      name: 'Kraliçe Alliandre',
      aliases: ['Alliandre', 'Işığın Kutsanmışı'],
      bio: 'Ghealdan kraliçesi. Kısa sürede değişen birkaç hükümdarın ardından tahta çıkmış ve Masema’nın güç kazandığı dönemde hüküm sürmektedir.',
    },
  },
  locations: [
    ...[...visitors, 'alliandre', 'masema'].map(id => [id, 'samaraProphetHouse']),
    ...[...visitors, 'galad'].map(id => [id, 'samaraStreets']),
  ],
  mentions: ['rand'],
};
