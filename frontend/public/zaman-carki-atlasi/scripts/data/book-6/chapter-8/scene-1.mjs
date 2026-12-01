export default {
  title: 'Fırtına Bulutları Toplanıyor',
  place: 'salidarPrivateRoom',
  summary: 'Salidar’da Aes Sedailer ve eğitime katılanlar görülür. Beyaz Kule’nin elçisinin kimliği öğrenilir.',
  facts: {
    'lelaine-akashi': {
      name: 'Lelaine Akashi', aliases: ['Lelaine'],
      bio: 'Mavi Ajah mensubu ve Salidar’daki Kule Meclisi’nde Ajah’ını temsil eden Aes Sedai.',
    },
    'tarna-feir': {
      name: 'Tarna Feir', aliases: ['Tarna', 'Tarna Sedai'],
      bio: 'Kızıl Ajah mensubu Aes Sedai. Beyaz Kule’nin Salidar’a gönderdiği elçi.',
    },
    theodrin: {
      bio: 'Salidar’da Kabuledilmişliğin üstünde bir konuma yükseltilmiş Tek Güç kullanıcısı. Kendi engelini aşmıştır ve Nynaeve’in eğitimine yardımcı olur.',
    },
    uno: {
      bio: 'Shienarlı, tek gözlü asker ve Fal Dara’nın eski subaylarından biri. Gareth Bryne’ın Salidar’daki ordusunda subaydır.',
    },
  },
  locations: [
    ['moghedien', 'salidarKitchen'],
    ...['logain', 'lelaine-akashi'].map(id => [id, 'salidarInn']),
    ...['myrelle', 'siuan', 'leane', 'gareth-bryne', 'uno'].map(id => [id, 'salidar']),
    ...['elayne', 'nicola', 'theodrin'].map(id => [id, 'salidarClassroom']),
    ...['elayne', 'nynaeve', 'moghedien'].map(id => [id, 'salidarPrivateRoom']),
    ['tarna-feir', 'salidarCouncil'],
    ...['thom', 'juilin-sandar'].map(id => [
      id, 'amadiciaScouting', 'reported', 'Nynaeve, Amadicia’da keşif için Salidar’dan ayrıldığını ve henüz dönmediğini belirtir.',
      { retainReport: true },
    ]),
  ],
  mentions: [
    'lan', 'rand', 'javindhra', 'elaida', 'raolin', 'guaire', 'saldaea-false-dragon',
    'sheriam', 'perrin', 'mat', 'egwene', 'nisao-dachen', 'faolain',
  ],
};
