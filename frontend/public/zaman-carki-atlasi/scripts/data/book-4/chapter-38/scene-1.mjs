const houseOccupants = ['liandrin', 'eldrith', 'marillin-gemalphin', 'jeaine-caide', 'asne', 'rianna-andomeran', 'gyldin'];

export default {
  title: 'Gizli Yüzler',
  place: 'tanchicoSilverBreezes',
  summary: 'Tanchico’da Egeanin, Carridin ve Liandrin farklı yerlerde görülür.',
  facts: {
    egeanin: {
      aliases: ['Egeanin', 'Elidar Hanım', 'Elidar', 'Mistress Elidar'],
      bio: 'Seanchan donanmasında görevli bir gemi kaptanı. Tanchico’da Elidar Hanım adını kullanır.',
    },
    'floran-gelb': { bio: 'Bayle Domon’un eski tayfasından. Tanchico’da Egeanin için para karşılığı çalışan bir adam.' },
    'jaichim-carridin': {
      aliases: ['Carridin', 'Bors'],
      bio: 'Işığın Çocukları’nın Sorgucular kolunda kıdemli komutan ve gizli bir Karanlıkdostu. Bors adını kullanır.',
    },
    andric: { name: 'Kral Andric', aliases: ['Andric'], bio: 'Tarabon kralı. Amathera’yı Panarch makamına aday gösterir.' },
    amathera: { name: 'Amathera', bio: 'Tarabonlu bir soylu ve Kral Andric’in Panarch adayı.' },
    eldrith: { name: 'Eldrith', bio: 'Kahverengi Ajah’tan ayrılan ve Liandrin’in grubunda yer alan Kara Ajah mensubu bir Aes Sedai.' },
    asne: { name: 'Asne', aliases: ['Ásne'], bio: 'Eskiden Yeşil Ajah’a bağlı olan Kara Ajah mensubu bir Aes Sedai.' },
    gyldin: { name: 'Gyldin', bio: 'Tanchico’da Liandrin ve beraberindekilerin kaldığı evde hizmetçi olarak tanınan kadın.' },
    bethamin: { name: 'Bethamin', bio: 'Falme’den sonra kaçan bir Seanchan sul’dam’ı. Tek Güç’ü yönlendirme yeteneği vardır ve a’dam’la bağlanabilir.' },
  },
  locations: [
    ...['floran-gelb', 'bayle-domon'].map(id => [id, 'tanchicoSilverBreezes']),
    ['jaichim-carridin', 'tanchicoCarridinResidence'],
    ...houseOccupants.map(id => [id, 'tanchicoBlackAjahHouse']),
    ['egeanin', 'tanchicoEgeaninHouse'],
    ['bethamin', 'tanchicoEgeaninCellar'],
  ],
  mentions: ['andric', 'amathera', 'suroth', 'rand', 'perrin', 'mat', 'baalzamon', 'chesmal-emry'],
};
