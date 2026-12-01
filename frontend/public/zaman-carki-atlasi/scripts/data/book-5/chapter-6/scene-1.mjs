export default {
  title: 'Kapılar',
  place: 'rhuideanMaidensRoof',
  summary: 'Rhuidean’da Rand farklı konutlar arasında gidip gelir. Klan şefleri ona Shaidoların hareketini bildirir.',
  facts: {
    mat: {
      bio: 'İki Nehirli bir ta’veren ve Valere Borusu’nu üfleyen kişi. Başka çağlarda yaşamış insanların anılarını taşır. Tilki başlı madalyonu, kendisine doğrudan yöneltilen Şifa akışına karşı koruma sağlar.',
    },
  },
  locations: [
    ...['mat', 'melindhra', 'moiraine', 'lan', 'adelin'].map(id => [id, 'rhuideanMatQuarters']),
    ['asmodean', 'rhuideanAsmodeanQuarters'],
    ['lanfear', 'rhuideanMaidensRoof'],
    ['lanfear', 'lanfearLeftRhuidean'],
    ...['rand', 'rhuarc'].map(id => [id, 'rhuideanMaidensRoof']),
  ],
  mentions: ['graendal', 'lews-therin', 'rahvin', 'sammael', 'demandred', 'semirhage', 'moghedien', 'couladin'],
};
