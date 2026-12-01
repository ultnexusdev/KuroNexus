export default {
  title: 'Tutulacak Sözler',
  place: 'ebouDarTarasinPalace',
  summary: 'Tarasin Sarayı’nda Kandaş çiftliğine gitmek için hazırlık başlar. Mat, Olver’i bulmak için şehre çıkar.',
  facts: {
    'renaile-din-calon': {
      name: 'Renaile din Galon Mavi Yıldız',
      aliases: ['Renaile', 'Renaile din Calon Blue Star', 'Renaile din Calon Mavi Yıldız'],
      bio: 'Deniz Halkı’nın Gemiler Hanımı’na bağlı Rüzgârbulucu. Ebou Dar’a gelen Deniz Halkı heyetinin başındadır.',
    },
    gholam: {
      name: 'Gholam',
      bio: 'Gölge Savaşı sırasında Aes Sedaileri öldürmek için yaratılan kemiksiz bir varlık. Tek Güç’ü yönlendirebilen kişileri hisseder ve Tek Güç ona işlemez. Mat’in tilki başlı madalyonu ona zarar verebilir.',
    },
  },
  locations: [
    ...['mat', 'tylin', 'elayne', 'nynaeve', 'merilille', 'vandene', 'adeleas', 'sareitha-tomares', 'careane-fransi',
      'reanne', 'sumeko', 'renaile-din-calon', 'aviendha', 'birgitte', 'lan', 'thom', 'juilin-sandar']
      .map(id => [id, 'ebouDarTarasinPalace']),
    ['gholam', 'ebouDarRahadStorehouse', 'reported',
      'Mat, Rahad’daki depoda karşılaştıkları varlığı anlatır.', { retainReport: true }],
    ['gholam', 'ebouDarAfterStorehouse'],
    ['ispan', 'ebouDarIspanCustody', 'reported', 'Ispan’ın sarayda Kandaşların gözetiminde olduğu belirtilir.', { retainReport: true }],
    ['olver', 'ebouDarOlverMissing', 'reported', 'Saraydan çıktığı bildirilir.', { retainReport: true }],
    ...['thom', 'juilin-sandar', 'harnan', 'chel-vanin'].map(id => [id, 'ebouDar', 'approximate']),
    ['mat', 'ebouDarCollapsedStreet', 'confirmed', 'Son gözlem, Seanchan saldırısı sırasında sokağa bir duvarın çökmesiyle kesilir.'],
  ],
  mentions: ['beslan', 'nalesean'],
};
