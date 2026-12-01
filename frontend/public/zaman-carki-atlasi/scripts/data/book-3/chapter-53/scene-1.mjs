export default {
  title: 'Ruh Akışı',
  place: 'starPrivateRoom',
  summary: 'Perrin ve yol arkadaşları Yıldız Hanı’nda yeniden buluşur.',
  facts: {
    corianin: { bio: 'Beyaz Kule’nin yüzyıllar önce yaşamış bir Düşgöreni. Düşler Dünyası’yla bağlantılı olan yüzüğü ve ahşap kirpi biçimindeki ter’angreali incelemiştir.' },
  },
  locations: [
    ['dermid-ajala', 'ajalaSmithy'],
    ['jurah-haret', 'starInn'],
    ...['faile', 'perrin', 'loial', 'moiraine', 'lan'].map(id => [id, 'starPrivateRoom']),
    ['rand', 'tearStreet', 'reported', 'Moiraine ile Lan, Rand’ın Tear’da olduğunu bildirir.', { retainReport: true }],
  ],
  mentions: ['be-lal', 'corianin', 'hopper'],
};
