export default {
  title: 'Geri Alınamaz Sözler',
  place: 'fortressOfLight',
  summary: 'Amador’da Işığın Kalesi’nin yönetimi değişir. Morgase ve yanındakiler doğuya doğru yola çıkar.',
  facts: {
    morgase: {
      name: 'Morgase Trakand', aliases: ['Morgase', 'Kraliçe Morgase Trakand'],
      bio: 'Andor’un eski kraliçesi, Elayne ile Gawyn Trakand’ın annesi. Tahtı Elayne lehine bırakma kararını yakın çevresi bilir.',
    },
    tallanvor: {
      name: 'Martyn Tallanvor', aliases: ['Tallanvor', 'Teğmen Tallanvor'],
      bio: 'Andor Kraliçesi’nin Muhafızları’nda görevli, Morgase’a bağlı bir teğmen.',
    },
    amathera: {
      aliases: ['Thera'],
      bio: 'Tarabon’un eski Panarch’ı. Seanchanların elinde Thera adıyla da’covale olarak tutulur.',
    },
  },
  locations: [
    ...['morgase', 'suroth', 'alwhin', 'ryma', 'amathera'].map(id => [id, 'fortressOfLightNiallOffice']),
    ...['morgase', 'tallanvor', 'basel-gill', 'lamgwin', 'lini-eltring', 'breane-taborwin', 'balwer']
      .map(id => [id, 'amadorEastDeparture', 'approximate']),
    ...['eamon-valda', 'asunawa'].map(id => [
      id, 'amadorNorthMarch', 'reported', 'Morgase, Masema’ya karşı kuzeye gittiklerini aktarır.', { retainReport: true },
    ]),
  ],
  mentions: ['pedron-niall', 'elayne', 'gawyn', 'galad', 'masema'],
};
