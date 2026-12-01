export default {
  title: 'Şahin',
  place: 'snowGoose',
  summary: 'Perrin’in grubu Remen’den Kar Kazı’yla ayrılır. Gemide yeni bir yol arkadaşı kendini tanıtır.',
  facts: {
    'jaim-adarra': { name: 'Jaim Adarra', aliases: ['Adarra', 'Kaptan Adarra'], bio: 'Manetherendrelle Nehri’nde seyreden Kar Kazı’nın kaptanı.' },
    faile: { name: 'Faile', aliases: ['Zarine', 'Zarine Bashere', 'Faile Bashere', 'Mandarb'], bio: 'Doğum adı Zarine Bashere olan bir Boru Avcısı. Faile adı Kadim Lisan’da “şahin” demektir.' },
  },
  locations: [
    ['orban', 'remenInn'],
    ...['perrin', 'moiraine', 'lan', 'loial', 'jaim-adarra', 'faile'].map(id => [
      id, 'snowGoose', 'approximate', 'Kar Kazı, Remen’den ayrıldıktan sonra nehir aşağı ilerliyor.',
    ]),
  ],
  mentions: ['gaul', 'gann', 'thom', 'min', 'rogosh'],
};
