export default {
  title: 'Desenin İçinde',
  place: 'remenInn',
  summary: 'Perrin’in grubu Lugard Yolu’ndan Remen’e ulaşır. Rand’ın izine dair en yeni haber Fyall’dan gelir.',
  facts: {
    'gainor-furlan': { name: 'Gainor Furlan', aliases: ['Furlan', 'Gainor'], bio: 'Remen’deki Wayland’in Demirhanesi Hanı’nın sahibi.' },
    orban: { name: 'Lord Orban', aliases: ['Orban'], bio: 'Valere Borusu’nu arayan Boru Avcıları’ndan biri.' },
    gann: { name: 'Lord Gann', aliases: ['Gann'], bio: 'Lord Orban’la birlikte yolculuk eden bir Boru Avcısı.' },
    leich: { name: 'Leich Ana', aliases: ['Leich', 'Mother Leich'], bio: 'Remen’de adı geçen otacı ve şifacı.' },
  },
  locations: [
    ...['perrin', 'moiraine', 'lan', 'loial', 'gainor-furlan', 'orban', 'gann'].map(id => [id, 'remenInn']),
    ['rand', 'fyall', 'reported', 'Perrin’in grubu Rand’ın geçişinin izlerini en son Fyall’da bulur.', { retainReport: true }],
    ['rand', 'enRouteToTear', 'reported', 'Fyall’dan sonraki konumu henüz belli değildir.', { retainReport: true }],
  ],
  mentions: ['leich', 'hopper', 'egwene', 'verin', 'mat', 'min', 'creator', 'dark'],
};
