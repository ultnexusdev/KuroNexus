export default {
  title: 'Karanlık Bekliyor',
  place: 'carysfordApproach',
  summary: 'Dört Kral’dan sonraki duraklar geriye dönüşle anlatılıyor. Anlatılan en ileri noktada Hyam Kinch, Rand ve Mat’i Carysford’dan önce indiriyor.',
  facts: {
    'hyam-kinch': { name: 'Hyam Kinch', aliases: ['Kinch'], bio: 'Caemlyn Yolu çevresinde yaşayan bir çiftçi.' },
    'alpert-mull': { name: 'Alpert Mull', aliases: ['Mull'], bio: 'Dört Kral çevresinde yaşayan bir çiftçi.' },
    'old-bain': { name: 'İhtiyar Bain', aliases: ['Bain', 'Old Bain'], bio: 'Alpert Mull’un saman satın aldığı kişi.' },
    'rulan-allwine': { name: 'Rulan Allwine', aliases: ['Allwine'], bio: 'Market Sheran’da bir hanın sahibi.' },
    paitr: { name: 'Paitr', bio: 'Market Sheran’da adı öğrenilen bir Karanlıkdostu.' },
    'ackley-farren': { name: 'Ackley Farren', aliases: ['Farren'], bio: 'Caemlyn Yolu çevresinde yaşayan ve bir çiftçinin geçmişten tanıdığı kişi.' },
    inlow: { name: 'Inlow Usta', aliases: ['Inlow', 'Master Inlow'], bio: 'Caemlyn Yolu üzerindeki The Queen’s Man Hanı’nın sahibi.' },
    'mother-brune': { name: 'Brune Ana', aliases: ['Brune', 'Mother Brune'], bio: 'The Queen’s Man Hanı’nın bulunduğu köydeki ebe.' }
  },
  locations: [
    ['rand', 'carysfordApproach', 'approximate', 'Bölümün başındaki ileri tarihli sahnede Hyam Kinch burada indiriyor.'],
    ['mat', 'carysfordApproach', 'approximate'], ['hyam-kinch', 'carysfordApproach', 'approximate'],
    ['rulan-allwine', 'marketSheran'], ['paitr', 'marketSheran', 'confirmed', 'Geriye dönüşte hanın salonunda görülüyor.'],
    ['inlow', 'queensManVillage', 'approximate']
  ],
  mentions: ['old-bain', 'ackley-farren', 'mother-brune', 'howal-gode', 'baalzamon', 'logain'],
};
