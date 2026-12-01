export default {
  title: 'Gezginler',
  place: 'travelersCamp',
  summary: 'Perrin, Egwene ve Elyas, güneye ve doğuya ilerlerken Gezginlerle karşılaşıyor.',
  facts: {
    raen: { name: 'Raen', aliases: ['Mahdi', 'Arayıcı'], bio: 'Yaprak Yolu’nu izleyen bir Gezgin topluluğunun önderi ve Ila’nın eşi.' },
    ila: { name: 'Ila', bio: 'Gezgin topluluğunun bir üyesi, Raen’in eşi ve Aram’ın büyükannesi.' },
    aram: { name: 'Aram', bio: 'Yaprak Yolu’nu izleyen Gezginlerden bir genç, Raen ile Ila’nın torunu.' },
    'wil-alseen': { name: 'Wil al’Seen', aliases: ['Wil al’Seen of Deven Ride'], bio: 'Deven Ride’dan, al’Seen ailesine mensup bir genç.' },
    'dawn-prophecy': { name: 'Şafakla Gelen', aliases: ['He Who Comes With the Dawn'], kind: 'lore', bio: 'Aiel kehanetinde beklenen kişiye verilen unvan.' },
  },
  locations: [
    ['perrin', 'travelersCamp', 'approximate'], ['egwene', 'travelersCamp', 'approximate'],
    ['elyas', 'travelersCamp', 'approximate'], ['raen', 'travelersCamp', 'approximate'], ['ila', 'travelersCamp', 'approximate'], ['aram', 'travelersCamp', 'approximate'],
    ['dapple', 'travelersCamp', 'approximate'], ['hopper', 'travelersCamp', 'approximate']
  ],
  mentions: ['haral', 'alsbet', 'wil-alseen', 'dawn-prophecy', 'rand', 'mat'],
};
