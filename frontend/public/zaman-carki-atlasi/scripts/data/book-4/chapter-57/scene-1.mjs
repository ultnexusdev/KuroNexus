const atTheLedge = ['mat', 'rhuarc', 'heirn', 'adelin', 'couladin', 'sevanna', 'bael', 'jheran', 'lanfear'];
const atTheCamp = ['egwene', 'moiraine', 'lan', 'aviendha', 'amys', 'bair', 'melaine', 'hadnan-kadere', 'isendre', 'keille-shaogi', 'jasin-natael'];

export default {
  title: 'Üç Kat Topraklar’da Bir Kırılış',
  place: 'alcairDalLedge',
  summary: 'Klanlar Alcair Dal’da buluşur. Rand bölüm sonunda bir geçitten geçerek ayrılır.',
  facts: {
    bael: { name: 'Bael', bio: 'Goshien Aiellerinin klan şefi.' },
    jheran: { name: 'Jheran', bio: 'Shaarad Aiellerinin klan şefi.' },
    sevanna: { bio: 'Comarda Mezrası’nın çatıhanımı ve Suladric’in dul eşi. Yeni şef seçilene kadar Shaidoları temsil eder.' },
  },
  locations: [
    ...atTheCamp.map(id => [id, 'alcairDalCamp', 'approximate']),
    ...atTheLedge.map(id => [id, 'alcairDalLedge', 'approximate']),
    ['rand', 'alcairDalLedge', 'approximate'],
    ['rand', 'alcairDalGateway'],
  ],
  mentions: ['asmodean', 'sammael', 'demandred', 'rahvin', 'shaiel', 'janduin', 'perrin'],
};
