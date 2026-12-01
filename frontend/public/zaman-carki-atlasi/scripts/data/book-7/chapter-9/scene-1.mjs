export default {
  title: 'Bir Çift Gümüşdiken',
  place: 'salidarMarchCampPaths',
  summary: 'Egwene, Salidar ordusunun kampında Siuan ve Leane’le görüşür. Nicola ile Areina daha sonra onunla konuşur.',
  facts: {
    leane: {
      bio: 'Siuan Sanche’ın eski Vakayiname Muhafızı. Nynaeve, kesilmiş Tek Güç bağını onarır. Yeniden Aes Sedai olarak tanınır ve Yeşil Ajah’a katılır.',
    },
    nicola: {
      name: 'Nicola Treehill', aliases: ['Nicola'],
      bio: 'Samara’dan kaçıp Salidar’da eğitim alan bir acemi. Geleceği Bildirme Yeteneği vardır ve ta’verenleri ayırt edebilir.',
    },
    areina: {
      name: 'Areina Nermasiv', aliases: ['Areina'],
      bio: 'Illian’da yemin etmiş bir Boru Avcısı ve Samara’dan Salidar’a gelen mültecilerden biri. Nicola’nın yol arkadaşıdır.',
    },
  },
  locations: [
    ...['egwene', 'siuan', 'leane', 'chesa'].map(id => [id, 'salidarMarchAmyrlinTent']),
    ...['egwene', 'leane', 'nicola', 'areina'].map(id => [id, 'salidarMarchCampPaths']),
  ],
  mentions: ['faolain', 'theodrin', 'romanda', 'lelaine-akashi', 'rand', 'alanna', 'merana', 'verin',
    'alviarin', 'tiana-noselle', 'thom', 'juilin-sandar', 'nynaeve', 'elayne', 'moghedien'],
};
