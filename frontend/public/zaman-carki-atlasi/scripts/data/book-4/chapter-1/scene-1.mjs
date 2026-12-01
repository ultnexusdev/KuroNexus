export default {
  title: 'Gölge Tohumları',
  place: 'amyrlinStudy',
  summary: 'Min Tar Valon’a gelir. Taren Salı ve Cantorin’deki grupların konumları da görülür.',
  facts: {
    min: {
      aliases: ['Min', 'Geyik ve Aslan’daki genç kadın', 'Elmindreda'],
      bio: 'İnsanların çevresinde hayatlarına dair ipuçları veren imgeler gören genç bir kadın. Elmindreda adını taşır ve Beyaz Kule’de bu adla tanınır.',
    },
    'sahra-covenry': { name: 'Sahra Covenry', aliases: ['Sahra'], bio: 'Beyaz Kule’nin acemilerinden biri. Min’i Elmindreda adıyla tanır.' },
    elaida: { bio: 'Kırmızı Ajah mensubu ve Kehanet yeteneğine sahip bir Aes Sedai. Kraliçe Morgase’ın danışmanı olarak görev yapmıştır.' },
    ordeith: { name: 'Ordeith', aliases: ['Ordeith Efendi'], bio: 'Pedron Niall’ın emriyle İki Nehir’deki Beyazpelerinlere eşlik eden adam. Adı Kadim Lisan’da Ağaçkurdu anlamına gelir.' },
    suroth: { bio: 'Toman Burnu’ndan çekilen Seanchan öncü kuvvetlerine komuta eden Yüksek Leydi.' },
    alwhin: { bio: 'Yüksek Leydi Suroth’un hizmetinde so’jhin rütbesine yükselmiş eski bir sul’dam.' },
  },
  locations: [
    ...['min', 'siuan', 'leane'].map(id => [id, 'amyrlinStudy']),
    ...['sahra-covenry', 'gawyn', 'elaida', 'alviarin'].map(id => [id, 'amyrlinAntechamber']),
    ...['faolain', 'sheriam'].map(id => [id, 'towerPetitionHall']),
    ...['dain-bornhald', 'jaret-byar', 'ordeith'].map(id => [id, 'tarenFerry']),
    ...['suroth', 'alwhin', 'ryma'].map(id => [
      id, 'cantorinVilla', 'approximate', 'Pin haritada Aile Somera adaları çevresini gösterir.',
    ]),
  ],
  mentions: [
    'hammar', 'galad', 'moiraine', 'verin', 'rand', 'mat', 'perrin', 'egwene', 'elayne', 'nynaeve',
    'gitara-moroso', 'morgase', 'geofram', 'pedron-niall', 'turak',
  ],
};
