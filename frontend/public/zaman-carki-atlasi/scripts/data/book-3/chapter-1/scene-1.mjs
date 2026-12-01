export default {
  title: 'Bekleyiş',
  place: 'mistMountainsCamp',
  summary: 'Perrin ve Shienarlı keşif grubu Puslu Dağlar’da Leya’yla karşılaşır ve kampa döner.',
  facts: {
    leya: { name: 'Leya', bio: 'Tenekeciler diye de anılan, Yaprak Yolu’nu izleyen Tuatha’an halkından bir gezgin.' },
  },
  locations: [
    ...['perrin', 'masema', 'ragan', 'uno', 'leya', 'loial', 'min'].map(id => [id, 'mistMountainsCamp', 'approximate']),
    ['moiraine', 'mistMountainsCamp', 'reported', 'Perrin’i Leya’yı karşılamak üzere kamptan Moiraine göndermiştir.', { retainReport: true }],
  ],
  mentions: ['rand'],
};
