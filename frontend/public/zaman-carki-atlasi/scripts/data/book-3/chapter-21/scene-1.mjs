export default {
  title: 'Düşler Dünyası',
  place: 'verinStudy',
  summary: 'Egwene, Verin’in odasında Düşler Dünyası hakkında bilgi alır.',
  facts: {
    egwene: { bio: 'Bran ile Marin al’Vere’nin kızı ve Beyaz Kule acemisi. Toprak akışlarında güçlüdür. Verin, onun bir Düşgören olabileceğini düşünür.' },
    rosel: { name: 'Essamlı Rosel', aliases: ['Rosel', 'Rosel of Essam'], kind: 'history', bio: 'Kırılış’tan yaklaşık iki yüzyıl sonra yaşayan ve eski bir metni inceleyen kişi.' },
    corianin: { name: 'Corianin Nedeal', aliases: ['Corianin'], kind: 'history', bio: 'Beyaz Kule’nin yüzyıllar önce yaşamış bir Düşgöreni. Düşler Dünyası’na geçiş sağlayan yüzüğü incelemiştir.' },
  },
  locations: ['egwene', 'verin'].map(id => [id, 'verinStudy']),
  mentions: ['rosel', 'corianin', 'baalzamon', 'ishamael', 'liandrin', 'anaiya', 'dark', 'creator', 'nynaeve'],
};
