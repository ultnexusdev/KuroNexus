export default {
  title: 'Ormanın Dışında',
  place: 'village',
  summary: 'Rand, Tam’ı Emond Meydanı’na ulaştırıyor ve yardım istemek için Moiraine’i buluyor.',
  facts: {
    mat: { bio: 'Abell Cauthon’un oğlu ve Rand ile Perrin’in çocukluk arkadaşı olan bir İki Nehirli.' },
    moiraine: {
      name: 'Moiraine Sedai',
      aliases: ['Moiraine', 'Leydi Moiraine', 'Aes Sedai'],
      bio: 'Tek Güç’ü kullanabilen bir Aes Sedai. Lan onun Muhafızıdır.',
    },
    lan: {
      bio: 'Moiraine’in Muhafızı ve deneyimli bir savaşçı.',
    },
    abell: {
      name: 'Abell Cauthon',
      aliases: ['Abell'],
      bio: 'Emond Meydanı’nda yaşayan Mat Cauthon’un babası.',
    },
    berin: {
      name: 'Berin Thane',
      aliases: ['Berin'],
      bio: 'Emond Meydanı’nın değirmencisi Jon Thane’in kardeşi.',
    },
    calder: {
      name: 'Bayan Calder',
      aliases: ['Calder', 'Mistress Calder'],
      bio: 'Emond Meydanı’nda yaşayan, Calder ailesine mensup bir köylü.',
    },
    darl: {
      name: 'Darl Coplin',
      aliases: ['Darl'],
      bio: 'Emond Meydanı köylüsü ve Hari Coplin’in kardeşi.',
    },
  },
  locations: [
    ['rand', 'village'],
    ['tam', 'innRoom'],
    ['haral', 'village'],
    ['egwene', 'village'],
    ['nynaeve', 'village'],
    ['thom', 'inn'],
    ['bran', 'inn'],
    ['moiraine', 'village'],
    ['lan', 'village'],
    ['mat', 'village', 'reported', 'Haral Luhhan, Rand’a Mat’in sağ olduğunu söylüyor.']
  ],
  mentions: ['abell', 'berin', 'calder', 'darl', 'peddler'],
};
