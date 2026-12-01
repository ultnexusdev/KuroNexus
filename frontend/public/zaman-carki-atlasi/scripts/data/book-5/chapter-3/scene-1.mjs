export default {
  title: 'Solgun Gölgeler',
  place: 'rhuideanStreets',
  summary: 'Rand, Asmodean’la Rhuidean’da konuşur. Mat, şehrin sokaklarında Melindhra’yla tanışır.',
  facts: {
    enaila: { name: 'Enaila', bio: 'Rhuidean’da Rand’a eşlik eden Mızrağın Kızlarından bir Aiel savaşçısı.' },
    melindhra: { name: 'Melindhra', bio: 'Shaido klanının Jumai boyundan bir Mızrağın Kızı. Mat Cauthon’a ilgi duyar.' },
    semirhage: { name: 'Semirhage', kind: 'lore', bio: 'Efsaneler Çağı’nda Gölge’ye katılan on üç Terkedilmiş’ten biri.' },
    asmodean: {
      bio: 'Ölümsüzlük arayışıyla Gölge’ye katılan Efsaneler Çağı âşığı ve bir Terkedilmiş. Jasin Natael adıyla dolaşır ve Rand’a saidin’i kullanmayı öğretir.',
    },
    mat: {
      bio: 'İki Nehirli bir ta’veren ve Valere Borusu’nu üfleyen kişi. Başka çağlarda yaşamış insanların anılarını taşır. Tilki başlı gümüş bir madalyonu ve Kadim Lisan yazılı bir mızrağı vardır.',
    },
  },
  locations: [
    ['asmodean', 'rhuideanAsmodeanQuarters'],
    ...['rand', 'mat', 'adelin', 'enaila', 'melindhra'].map(id => [id, 'rhuideanStreets']),
    ['sammael', 'illian', 'reported', 'Asmodean, Sammael’in Illian’da olduğunu söyler.', { retainReport: true }],
  ],
  mentions: ['moiraine', 'hadnan-kadere', 'graendal', 'moghedien', 'rahvin', 'semirhage', 'demandred', 'lews-therin', 'perrin', 'artur'],
};
