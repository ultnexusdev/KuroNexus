export default {
  title: 'Kan Kanı Çeker',
  place: 'falDaraInfirmary',
  summary: 'Mat revire götürülüyor. Verin zindandaki yazıları yorumlarken Rand, Amyrlin’in huzuruna çağrılıyor.',
  facts: {
    timora: { name: 'Leydi Timora', aliases: ['Timora'], bio: 'Fal Dara’da Leydi Amalisa’nın maiyetinde bulunan bir leydi.' },
    lanfear: { aliases: ['Gecenin Kızı', 'Daughter of the Night'], bio: 'Terkedilmişlerden biri. Adı Eski Dil’de Gecenin Kızı anlamına gelir. Efsaneler Çağı’nda Lews Therin’le ilişkisi vardı.' },
    ilyena: { name: 'Ilyena', kind: 'history', bio: 'Lews Therin’in eşi.' },
    isam: { bio: 'Malkier kraliyet ailesinden, Lain ve Breyan’ın oğlu ve Lan’ın kuzeni.' },
  },
  locations: [
    ['mat', 'falDaraInfirmary'], ['leane', 'falDaraInfirmary'],
    ['moiraine', 'falDaraAudience'], ['siuan', 'falDaraAudience'], ['verin', 'falDaraAudience'],
    ['perrin', 'falDaraGuestRooms'], ['rand', 'falDaraGuestRooms'], ['lan', 'falDaraGuestRooms'],
  ],
  mentions: ['peddler', 'agelmar', 'serafelle', 'egwene', 'timora', 'liandrin', 'lanfear', 'lews-therin', 'ilyena', 'luc', 'tigraine', 'isam', 'artur'],
};
