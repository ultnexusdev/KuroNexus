export default {
  title: 'Gölgede Dört Kral',
  place: 'fourKingsExit',
  summary: 'Rand ve Mat, Dört Kral’daki handa kuşatılıyor. Yıldırımın açtığı delikten kaçıyorlar.',
  facts: {
    'saml-hake': { name: 'Saml Hake', aliases: ['Hake'], bio: 'Dört Kral’daki The Dancing Cartman Hanı’nın sahibi.' },
    jak: { name: 'Jak', bio: 'Dört Kral’daki The Dancing Cartman Hanı’nın görevlisi.' },
    strom: { name: 'Strom', bio: 'Dört Kral’daki The Dancing Cartman Hanı’nın görevlisi.' },
    'howal-gode': { name: 'Howal Gode', aliases: ['Gode'], bio: 'Dört Kral’da tüccar kılığında ortaya çıkan bir Karanlıkdostu.' },
    jaim: { name: 'Jaim', aliases: ['Jolly Jaim'], kind: 'lore', bio: 'Bir halk ezgisine adını veren kişi.' },
    'rhea-song': { name: 'Rhea', aliases: ['Rhea’s Fling'], kind: 'lore', bio: 'Dört Kral’da adı geçen bir halk ezgisinin kişisi.' },
  },
  locations: [
    ['rand', 'fourKingsExit', 'approximate'], ['mat', 'fourKingsExit', 'approximate'],
    ['saml-hake', 'dancingCartman'], ['jak', 'dancingCartman'], ['strom', 'dancingCartman'],
    ['howal-gode', 'dancingCartman', 'confirmed', 'Yıldırım düşmeden önce Rand ile Mat’in odasının önünde görülüyor.'],
  ],
  mentions: ['jaim', 'rhea-song', 'dark'],
};
