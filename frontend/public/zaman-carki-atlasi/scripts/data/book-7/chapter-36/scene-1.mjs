export default {
  title: 'Kılıçlar',
  place: 'cairhienRandQuarters',
  summary: 'Kamptaki düello sisle kesilir. Yaralanan Rand, Cairhien’deki Güneş Sarayı’na götürülür.',
  facts: {
    samitsu: {
      name: 'Samitsu',
      bio: 'Sarı Ajah mensubu, Şifa yeteneğiyle öne çıkan bir Aes Sedai. Cadsuane’le birlikte Cairhien’dedir.',
    },
    'damer-flinn': {
      bio: 'Andor Kraliçesi’nin Muhafızları’nda kırk yıl görev yapmış bir Asha’man. Saidin’le Şifa verme konusunda yeteneklidir.',
    },
  },
  locations: [
    ...['rand', 'min', 'caraline-damodred', 'darlin', 'cadsuane', 'samitsu', 'toram-riatin', 'peddler']
      .map(id => [id, 'cairhienSouthRebelCamp', 'approximate']),
    ...['toram-riatin', 'peddler'].map(id => [id, 'cairhienSouthCampDeparture']),
    ...['caraline-damodred', 'darlin'].map(id => [id, 'cairhienSunPalaceCourtyard']),
    ...['caraline-damodred', 'darlin'].map(id => [id, 'cairhienPalaceCompanionsDeparture']),
    ...['rand', 'min', 'cadsuane', 'samitsu', 'kiruna-nachiman', 'bera-harkin', 'amys',
      'dashiva', 'damer-flinn', 'jahar-narishma'].map(id => [id, 'cairhienRandQuarters']),
  ],
  mentions: ['corele-hovian', 'sorilea', 'lews-therin', 'saldaea-false-dragon'],
};
