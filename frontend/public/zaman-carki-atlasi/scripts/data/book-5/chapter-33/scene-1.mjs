const troupe = ['nynaeve', 'elayne', 'thom', 'juilin-sandar', 'valan-luca', 'petra', 'aludra', 'cerandin'];

export default {
  title: 'Kırmızı Meselesi',
  place: 'samaraSouthCamp',
  summary: 'Kumpanya Eldar Irmağı’nın güneyinde kamp kurar. Samara’dan gelen haberler aktarım olarak kaydedilir.',
  facts: {
    petra: { name: 'Petra', bio: 'Valan Luca’nın kumpanyasında güç gösterileri yapan sanatçı. Clarine’in eşidir.' },
    clarine: { name: 'Clarine', bio: 'Valan Luca’nın kumpanyasında köpeklerle gösteri yapan hayvan eğitmeni ve Petra’nın eşi.' },
    elayne: {
      bio: 'Kraliçe Morgase’ın kızı, Andor tahtının veliahtı ve Beyaz Kule’de bir Kabuledilmiş. Bir a’dam’ın nasıl çalıştığını çözebilecek kadar ter’angreal’leri incelemekte yeteneklidir.',
    },
  },
  locations: [
    ...troupe.map(id => [id, 'samaraSouthCamp', 'approximate']),
    ['galad', 'samara', 'reported', 'Juilin, Galad’ı Samara’da gördüğünü söyler.', { retainReport: true }],
    ['masema', 'samara', 'reported', 'Kumpanyada Peygamber’in Samara’da olduğu konuşulur.', { retainReport: true }],
  ],
  mentions: ['clarine', 'latelle', 'egwene', 'lan', 'morgase'],
};
