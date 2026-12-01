const salidarAesSedai = ['kiruna-nachiman', 'bera-harkin', 'alanna', 'faeldrin-harella', 'masuri-sokawa', 'merana',
  'rafela-cindal', 'seonid-traighan', 'verin'];
const rescueParty = ['perrin', 'rhuarc', 'sorilea', 'dobraine', 'dannil-lewin', 'havien-nurelle', 'amys', 'aram',
  'loial', 'nandera', 'sulin', 'gaul', 'ban-al-seen', 'wil-al-seen'];
const towerPrisoners = ['erian', 'katerine', 'sarene-nemdahl', 'coiren', 'nesune'];
const ashaman = ['saldaea-false-dragon', 'gedwyn', 'jur-grady', 'damer-flinn', 'fedwin-morr', 'eben-hopwil',
  'jahar-narishma', 'torval'];

export default {
  title: 'Dumai Kuyuları',
  place: 'dumaiWellsCamp',
  summary: 'Beyaz Kule heyeti ve Perrin’in grubu Dumai Kuyuları’na ulaşır. Siyah Kule’den gelenler de çatışmaya katılır.',
  facts: {
    gedwyn: {
      name: 'Gedwyn',
      bio: 'Tek Güç’ü kullanabilen ve Mazrim Taim’in komutası altında görev yapan tam rütbeli bir Asha’man.',
    },
    coiren: {
      bio: 'Gri Ajah mensubu Aes Sedai ve Elaida’nın Cairhien heyetinin başındaki isim. Dumai Kuyuları’nda ele geçirilen Beyaz Kule Aes Sedailerinden biri.',
    },
    merana: {
      bio: 'Caemlynli bir Aes Sedai, deneyimli arabulucu ve Salidar’ın ilk Caemlyn heyetinin eski başkanı. Dumai Kuyuları’nda Rand’a bağlılık yemini eden dokuz Aes Sedaiden biri.',
    },
    torval: {
      bio: 'Mazrim Taim’in Siyah Kule’de eğittiği, Saidin’i yönlendiren tam rütbeli bir Asha’man.',
    },
  },
  locations: [
    ...['gawyn', 'galina', 'rand', 'min', ...towerPrisoners].map(id => [id, 'dumaiWellsCamp']),
    ...[...rescueParty, ...salidarAesSedai].map(id => [id, 'dumaiWellsBattlefield']),
    ...ashaman.map(id => [id, 'dumaiWellsCamp']),
    ...[...rescueParty, ...salidarAesSedai].map(id => [id, 'dumaiWellsCamp']),
    ['gawyn', 'dumaiWellsGawynDeparture'],
    ['galina', 'dumaiWellsGalinaMissing', 'reported', 'Galina, çatışma sonrasında esirlerin arasında görülmez.',
      { retainReport: true }],
  ],
  mentions: ['egwene', 'lews-therin', 'sevanna', 'elayne', 'faile'],
};
