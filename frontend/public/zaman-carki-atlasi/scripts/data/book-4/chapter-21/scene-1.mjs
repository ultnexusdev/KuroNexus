export default {
  title: 'Yürek’e',
  place: 'heartOfStone',
  summary: 'Rand, Tear’ın soylularını Taş’ın Kalbi’nde toplar. Ayrılmadan önce Moiraine ve Egwene ile konuşur.',
  facts: {
    rand: { bio: 'Tam al’Thor’un büyüttüğü İki Nehirli genç ve Yenidendoğan Ejder. Saidin’i yönlendirebilir. Kurtlar onu Gölgekatili diye tanır.' },
    meilan: { bio: 'Tear’ın Yüksek Lordlarından biri. Cairhien’e gönderilecek Tear ordusunun komutanıdır.' },
    estanda: {
      name: 'Yüksek Leydi Estanda',
      aliases: ['Estanda'],
      bio: 'Tear’ın Yüksek Leydilerinden biri ve Tedosian’ın bakımını üstlenen soylu.',
    },
  },
  locations: [
    ...['mat', 'rhuarc', 'sunamon', 'meilan', 'torean', 'alteima', 'estanda'].map(id => [id, 'heartOfStone']),
    ['tedosian', 'stoneEstandaRooms', 'reported', 'Rand, Tedosian’ın Estanda’nın dairesine nakledildiğini söyler.', { retainReport: true }],
    ...['rand', 'moiraine', 'egwene'].map(id => [id, 'stoneCorridor']),
  ],
  mentions: ['lan', 'nynaeve', 'elayne', 'thom', 'siuan', 'saldaea-false-dragon', 'aviendha', 'perrin', 'faile', 'sammael', 'lanfear'],
};
