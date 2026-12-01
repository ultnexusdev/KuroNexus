const passengers = ['nynaeve', 'elayne', 'birgitte', 'thom', 'juilin-sandar', 'uno', 'ragan', 'agni-neres'];

export default {
  title: 'Vedalar',
  place: 'eldarRiverserpentDeparture',
  summary: 'Yolcular kumpanyadan ayrılıp Samara rıhtımında Irmakyılanı’na biner. Boannda henüz yolculuk hedefidir.',
  facts: {
    'agni-neres': { name: 'Agni Neres', aliases: ['Neres', 'Kaptan Neres'], bio: 'Eldar Irmağı’nda çalışan Irmakyılanı’nın kaptanı.' },
  },
  locations: [
    ...['aludra', 'petra', 'latelle', 'valan-luca'].map(id => [id, 'samaraMenagerie', 'approximate']),
    ['galad', 'samaraDock'],
    ...passengers.map(id => [id, 'eldarRiverserpentDeparture', 'approximate']),
  ],
  mentions: ['amathera', 'ronde-macura', 'lan', 'moghedien', 'rand', 'cerandin'],
};
