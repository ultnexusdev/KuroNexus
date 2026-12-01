export default {
  title: 'Yeniden Şifa Vermek',
  place: 'salidarCouncil',
  summary: 'Salidar’da Nynaeve’in Şifasının sonuçları görülür. Yeni gelen bir kadın Delana’ya kendini tanıtır.',
  facts: {
    siuan: {
      bio: 'Tear’ın Maule semtinde balıkçı bir ailede doğan eski Amyrlin. Nynaeve, kesilmiş Tek Güç bağını onarır. Aes Sedai olarak yeniden tanınır ve Mavi Ajah’ta kalır.',
    },
    leane: {
      bio: 'Siuan Sanche’ın eski Vakayiname Muhafızı. Nynaeve, kesilmiş Tek Güç bağını onarır. Aes Sedai olarak yeniden tanınır ve Yeşil Ajah’a katılmak için başvurmayı düşünür.',
    },
    delana: {
      name: 'Delana Mosalaine',
      aliases: ['Delana'],
      bio: 'Salidar’daki mecliste Gri Ajah’ı temsil eden ve gizlice Kara Ajah’a bağlı olan Aes Sedai.',
    },
    arangar: {
      aliases: ['Halima', 'Halima Saranov'],
      bio: 'Gölge’ye yeni bir bedenle dönen ve Salidar’da Halima Saranov adını kullanan kişi. Orada Delana’nın sekreteri olarak görünmeyi planlar.',
    },
  },
  locations: [
    ['logain', 'salidarLogainRoom'],
    ['nynaeve', 'salidarCouncil'],
    ['sheriam', 'salidarCouncil'],
    ['romanda', 'salidarCouncil'],
    ['myrelle', 'salidarCouncil'],
    ['morvrin', 'salidarCouncil'],
    ['takima', 'salidarCouncil'],
    ['lelaine-akashi', 'salidarCouncil'],
    ['janya-frende', 'salidarCouncil'],
    ['beonin', 'salidarCouncil'],
    ['nisao-dachen', 'salidarCouncil'],
    ['carlinya', 'salidarCouncil'],
    ['gareth-bryne', 'salidarOutsideLittleTower'],
    ['nynaeve', 'salidarPrivateRoom'],
    ['elayne', 'salidarPrivateRoom'],
    ['leane', 'salidarPrivateRoom'],
    ['siuan', 'salidarDelanaRoom'],
    ['delana', 'salidarDelanaRoom'],
    ['arangar', 'salidarDelanaRoom'],
  ],
  mentions: [
    'alric', 'moiraine', 'rand', 'egwene', 'cabriana-mecandes',
  ],
};
