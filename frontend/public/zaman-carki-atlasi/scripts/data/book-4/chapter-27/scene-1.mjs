const travelers = ['perrin', 'gaul', 'faile', 'loial', 'bain', 'chiad'];

export default {
  title: 'Yollarda',
  place: 'manetherenWaygate',
  summary: 'Perrin’in grubu Yollar’dan Puslu Dağlar’daki Manetheren Yol Kapısı’na çıkar.',
  facts: {},
  locations: [
    ...travelers.map(id => [id, 'manetherenWaygate', 'approximate']),
    ['machin-shin', 'waysManetherenGate'],
  ],
  mentions: [],
};
