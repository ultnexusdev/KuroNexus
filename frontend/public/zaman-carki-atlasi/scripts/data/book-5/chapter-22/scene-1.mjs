export default {
  title: 'Gece Gece Kuş Ötüşleri',
  place: 'taienAielCamp',
  summary: 'Taien yakınındaki kamp gece saldırıya uğrar. Mat ve Rand kampın farklı yerlerinde görülür.',
  facts: {
    mat: { bio: 'İki Nehirli bir ta’veren ve Valere Borusu’nu üfleyen kişi. Başka çağlarda yaşamış insanların anılarını taşır. Tilki başlı gümüş madalyonu, kendisine doğrudan yöneltilen bazı Tek Güç akışlarını engeller.' },
  },
  locations: [
    ...['mat', 'melindhra', 'hadnan-kadere', 'asmodean', 'melaine'].map(id => [id, 'taienAielCamp', 'approximate']),
    ...['rand', 'aviendha', 'egwene', 'amys', 'bair', 'moiraine', 'lan', 'adelin'].map(id => [id, 'taienRandTent', 'approximate']),
  ],
  mentions: ['artur', 'sammael', 'lews-therin', 'bael', 'dorindha'],
};
