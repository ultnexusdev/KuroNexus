const travelers = ['perrin', 'gaul', 'faile', 'loial', 'bain', 'chiad'];

export default {
  title: 'Yollarda',
  place: 'tearWaygate',
  summary: 'Altı yolcu Tear yakınındaki Yol Kapısı’na ulaşır. Perrin ile Gaul önce içeri girer.',
  facts: {},
  locations: [
    ...travelers.map(id => [id, 'tearWaygate', 'approximate']),
    ['perrin', 'waysFromTear'],
    ['gaul', 'waysFromTear'],
  ],
  mentions: ['rand'],
};
