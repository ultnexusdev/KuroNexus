export default {
  title: 'Saldaea Anıları',
  place: 'eianrodWagonCamp',
  summary: 'Hadnan Kadere’nin kervanı Eianrod’un dışında kamp kurmuştur. Hatıralardaki Saldaea yeni konum kaydı oluşturmaz.',
  facts: {
    'hadnan-kadere': { bio: 'Saldaealı bir tüccar ve kervan sahibi. Çocukluğundan beri Karanlıkdostudur.' },
    isendre: { bio: 'Kadere’nin kervanına katılan ve Rhuidean’da Mızrağın Kızları’nın hizmetinde bulunan bir Karanlıkdostu. Eianrod yakınlarında öldü.' },
  },
  locations: ['hadnan-kadere', 'isendre'].map(id => [id, 'eianrodWagonCamp', 'approximate']),
  mentions: ['moiraine', 'rand', 'asmodean', 'lanfear', 'aviendha', 'adelin', 'enaila', 'jolien'],
};
