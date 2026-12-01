export default {
  title: 'Avcılar ve Nöbetçiler',
  place: 'caemlynRoad',
  summary: 'Geyik ve Aslan Hanı’ndaki karşılaşmanın ardından grup, Nynaeve’le birlikte Baerlon’dan ayrılıyor.',
  facts: {
    arin: {
      name: 'Arin',
      bio: 'Baerlon’un Caemlyn Kapısı’nda görevli nöbetçi.',
    },
    dar: {
      name: 'Dar',
      bio: 'Baerlon’un Caemlyn Kapısı’nda görevli nöbetçi.',
    },
    rogosh: {
      name: 'Rogosh Kartalgöz',
      aliases: ['Rogosh', 'Talmourlu Rogosh', 'Rogosh Eagle-Eye'],
      kind: 'lore',
      bio: 'Valere Borusu’nun Büyük Avı hakkındaki eski öykülerin ün kazanmış kahramanlarından.',
    },
    blaes: {
      name: 'Matuchinli Blaes',
      aliases: ['Blaes', 'Blaes of Matuchin'],
      kind: 'lore',
      bio: 'Matuchinli bir efsane kahramanı. Valere Borusu’nun Büyük Avı’yla ilgili hikâyelerde adı geçer.',
    },
    lian: {
      name: 'Lian',
      kind: 'lore',
      bio: 'Eski bir direniş öyküsünün kahramanlarından biri.',
    },
    gaidal: {
      name: 'Gaidal Cain',
      aliases: ['Gaidal'],
      kind: 'lore',
      bio: 'Eski kahramanlık hikâyelerinde kılıç ustalığıyla anılan savaşçı.',
    },
    buad: {
      name: 'Albhainli Buad',
      aliases: ['Buad', 'Buad of Albhain'],
      kind: 'lore',
      bio: 'Son at sürüşüyle anılan Albhainli efsane kahramanı.',
    },
  },
  locations: [
    ['rand', 'caemlynRoad', 'approximate'],
    ['mat', 'caemlynRoad', 'approximate'],
    ['perrin', 'caemlynRoad', 'approximate'],
    ['egwene', 'caemlynRoad', 'approximate'],
    ['moiraine', 'caemlynRoad', 'approximate'],
    ['lan', 'caemlynRoad', 'approximate'],
    ['thom', 'caemlynRoad', 'approximate'],
    ['nynaeve', 'caemlynRoad', 'approximate'],
    ['fitch', 'stagLion', 'confirmed', 'Han yanmadan önce Lan’le konuşurken görülüyor.'],
    ['mutch', 'stagLionStables'],
    ['dain-bornhald', 'baerlonGate'],
    ['arin', 'baerlonGate'],
    ['dar', 'baerlonGate']
  ],
  mentions: ['min', 'dav', 'rogosh', 'blaes', 'lian', 'gaidal', 'buad', 'artur'],
};
