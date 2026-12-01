export default {
  title: 'Dalgadansözü',
  place: 'wavedancerTear',
  summary: 'Elayne ve Nynaeve, Tear rıhtımındaki Deniz Halkı gemisinde yolculuk için görüşür.',
  facts: {
    coine: {
      name: 'Coine din Jubai Vahşi Rüzgârlar',
      aliases: ['Coine', 'Coine din Jubai Wild Winds'],
      bio: 'Deniz Halkı’ndan Dalgadansözü gemisinin Seyirhanımı. Jorin’in kız kardeşidir.',
    },
    jorin: {
      name: 'Jorin din Jubai Beyaz Kanat',
      aliases: ['Jorin', 'Jorin din Jubai White Wing'],
      bio: 'Deniz Halkı’ndan Dalgadansözü gemisinin Rüzgârbulan’ı. Coine’in kız kardeşidir.',
    },
  },
  locations: ['elayne', 'nynaeve', 'coine', 'jorin'].map(id => [id, 'wavedancerTear']),
  mentions: ['rand'],
};
