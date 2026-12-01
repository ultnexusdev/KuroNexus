const prisoners = ['natti-cauthon', 'bodewhin-cauthon', 'eldrin-cauthon', 'haral', 'alsbet'];

export default {
  title: 'Eve Dönüş',
  place: 'inn',
  summary: 'Perrin ve yol arkadaşları Emond Meydanı’na döner. Badeçay Hanı’nda İki Nehir’den haber alırlar.',
  facts: {
    'adora-aybara': { name: 'Adora Aybara', aliases: ['Adora'], kind: 'history', bio: 'İki Nehirli Aybara ailesinden, Perrin’in iki kız kardeşinden büyüğü.' },
    'deselle-aybara': { name: 'Deselle Aybara', aliases: ['Deselle'], kind: 'history', bio: 'İki Nehirli Aybara ailesinden, Perrin’in iki kız kardeşinden küçüğü.' },
    'paet-aybara': { name: 'Paet Aybara', aliases: ['Paet'], kind: 'history', bio: 'İki Nehirli Aybara ailesinden, Perrin’in küçük erkek kardeşi.' },
    'natti-cauthon': {
      name: 'Natti Cauthon', aliases: ['Natti'],
      bio: 'Abell Cauthon’un eşi ve Mat, Bodewhin ile Eldrin’in annesi.',
    },
    'lord-luc': {
      name: 'Lord Luc',
      bio: 'Valere Borusu Avcılarından bir soylu. İki Nehir köylerinin savunmasını örgütleyen kişilerden biridir.',
    },
    daise: { bio: 'Emond Meydanı’nın Hikmet’i ve Wit Congar’ın eşi.' },
  },
  locations: [
    ...['perrin', 'gaul', 'faile', 'bain', 'chiad', 'bran', 'alvere'].map(id => [id, 'inn']),
    ['loial', 'alThorFarmCamp', 'approximate'],
    ...['tam', 'abell'].map(id => [
      id, 'westwood', 'reported', 'Bran, Batıormanı’nda saklandıklarını bildirir. Kesin yerleri bilinmiyor.', { retainReport: true },
    ]),
    ...prisoners.map(id => [
      id, 'twoRiversCaptivity', 'reported', 'Badeçay Hanı’nda aktarılan bilgi. Tutuldukları yer henüz doğrulanmadı.', { retainReport: true },
    ]),
  ],
  mentions: ['rand', 'mat', 'egwene', 'nynaeve', 'min', 'elayne', 'geofram', 'jaret-byar', 'peddler', 'cenn', 'daise', 'lord-luc',
    'adora-aybara', 'deselle-aybara', 'paet-aybara', 'slayer'],
};
