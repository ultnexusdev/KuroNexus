export default {
  title: 'Çark Dokuyor',
  place: 'falmeTurakHouse',
  summary: 'Thom, Cairhien’de Üzüm Salkımı’na döner. Uzakta, Padan Fain Falme’ye ulaşıp Turak’la görüşür.',
  facts: {
    ella: { name: 'Ella', bio: 'Cairhien’deki Üzüm Salkımı Hanı’nın görevlilerinden.' },
    huon: { name: 'Huon', bio: 'Yüce Lord Turak’ın hizmetindeki Seanchanlı görevli.' },
    'luthair-paendrag': { name: 'Luthair Paendrag', aliases: ['Luthair'], kind: 'history', bio: 'Artur Şahinkanadı’nın oğlu.' },
    tuon: { name: 'Tuon', bio: 'Seanchan İmparatoriçesi’nin ikinci kızı ve Kristal Taht’ın verasetinde öne çıkan kişi.' },
  },
  locations: [
    ...['thom', 'dena', 'zera'].map(id => [id, 'bunchOfGrapes']),
    ['barthanes', 'barthanesManor', 'reported', 'Zera, Barthanes’in konakta ölü bulunduğunu aktarıyor.', { retainReport: true }],
    ['peddler', 'falmeStreet'], ['turak', 'falmeTurakHouse'], ['huon', 'falmeTurakHouse'],
  ],
  mentions: ['ella', 'rand', 'galldrian', 'artur', 'luthair-paendrag', 'tuon'],
};
