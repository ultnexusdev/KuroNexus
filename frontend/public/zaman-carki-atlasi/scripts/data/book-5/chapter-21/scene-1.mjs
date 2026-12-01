const atCamp = [
  'rand', 'mat', 'moiraine', 'lan', 'hadnan-kadere', 'amys', 'bair', 'melaine',
  'egwene', 'aviendha', 'melindhra', 'sulin', 'asmodean', 'adelin',
];

export default {
  title: 'Armağan Kılıç',
  place: 'taienAielCamp',
  summary: 'Aiel kafilesi Jangai Geçidi’nin doğu ağzında, Taien yakınında kamp kurar.',
  facts: {
    bael: { bio: 'Goshien Aiellerinin klan şefi. Eşleri Dorindha ve Melaine’dir.' },
    melaine: { bio: 'Tel’aran’rhiod’da gezebilen ve Tek Güç’ü yönlendirebilen bir Aiel Bilgesi. Bael’in eşi ve Dorindha’nın ilk kız kardeşidir.' },
    dorindha: { bio: 'Goshien klan şefi Bael’in eşi ve Melaine’in ilk kız kardeşi.' },
  },
  locations: atCamp.map(id => [id, 'taienAielCamp', 'approximate']),
  mentions: ['bael', 'dorindha', 'laman', 'min', 'elayne'],
};
