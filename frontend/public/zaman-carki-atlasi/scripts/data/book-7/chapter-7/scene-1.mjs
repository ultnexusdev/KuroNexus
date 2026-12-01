export default {
  title: 'Çelmeler ve Tuzaklar',
  place: 'caemlynRandRooms',
  summary: 'Rand Cairhien’den Caemlyn’e geçer ve Andor’daki gelişmeleri öğrenir.',
  facts: {
    'fedwin-morr': {
      bio: 'Siyah Kule’de yetişmiş bir Adanmış. Rand’ın Caemlyn’deki gizli haberleşmesini yürütür.',
    },
    'eben-hopwil': { bio: 'Siyah Kule’de yetişmiş bir Adanmış ve Rand’ın yanına aldığı yönlendiricilerden biri.' },
    'jonan-adley': { bio: 'Siyah Kule’de yetişmiş bir Asker ve Rand’ın yanına aldığı yönlendiricilerden biri.' },
    dyelin: {
      name: 'Leydi Dyelin Taravin', aliases: ['Dyelin'],
      bio: 'Morgase’ın kuzeni ve Andor tahtının veraset sırasında Elayne’den sonra gelen soylu. Elayne adına naiplik yapar.',
    },
    naean: {
      name: 'Leydi Naean Arawn', aliases: ['Naean'],
      bio: 'Andor tahtında hak iddia eden Arawn Hanesi’nden soylu. Caemlyn’de gözaltına alındığı bildirilir.',
    },
    elenia: {
      name: 'Leydi Elenia Sarand', aliases: ['Elenia'],
      bio: 'Andor tahtında hak iddia eden Sarand Hanesi’nden soylu. Caemlyn’de gözaltına alındığı bildirilir.',
    },
  },
  locations: [
    ['min', 'cairhienSunPalaceQuarters'],
    ...['rand', 'sulin', 'enaila', 'jalani', 'jonan-adley', 'eben-hopwil', 'fedwin-morr']
      .map(id => [id, 'caemlynPalaceStables']),
    ...['rand', 'fedwin-morr', 'davram-bashere', 'deira', 'bael', 'melaine', 'dorindha'].map(id => [id, 'caemlynRandRooms']),
    ['dyelin', 'caemlyn', 'reported', 'Dyelin’in Caemlyn’de Elayne adına naip olduğu bildirilir.', { retainReport: true }],
    ...['naean', 'elenia'].map(id => [id, 'caemlynNoblesDetained', 'reported',
      'Rand’a, tahtta hak iddia etmelerinin ardından tutuklandıkları bildirilir.', { retainReport: true }]),
    ['arymilla', 'caemlynArymillaDeparture', 'reported', 'Arymilla’nın şehirden kaçtığı bildirilir.', { retainReport: true }],
  ],
  mentions: ['annoura', 'berelain', 'perrin', 'faile', 'elayne', 'aviendha', 'mat', 'lews-therin', 'sammael',
    'demandred', 'saldaea-false-dragon', 'caraline-damodred', 'toram-riatin', 'darlin', 'weiramon', 'semaradrid-maravin',
    'colavaere', 'pelivar', 'luan'],
};
