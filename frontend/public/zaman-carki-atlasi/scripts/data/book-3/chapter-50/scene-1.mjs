export default {
  title: 'Çekiç',
  place: 'starInn',
  summary: 'Perrin’in grubu Tear’da Yıldız Hanı’na yerleşir.',
  redirects: { samon: 'be-lal' },
  facts: {
    'jurah-haret': { name: 'Jurah Haret', aliases: ['Haret'], bio: 'Tear’da Yıldız Hanı’nın işletmecisi.' },
    'dermid-ajala': { name: 'Dermid Ajala', aliases: ['Ajala', 'Ajala Usta'], bio: 'Tear’da Yıldız Hanı’nın yanında demirhanesi olan bir usta.' },
    'be-lal': {
      aliases: ['Be’lal', 'Yüce Lord Samon', 'Yüksek Lord Samon', 'Samon', 'Kıskanç', 'Ağören'],
      bio: 'Efsaneler Çağı’nın Terkedilmişlerinden ve kılıç ustalarından biri. Tear’da Yüksek Lord Samon adını kullanır. Ogier kayıtlarında Kıskanç ve Ağören diye anılır.',
    },
    jalanda: { name: 'Jalanda', kind: 'past', bio: 'Aride’nin oğlu, Coiam’ın torunu bir Ogier yazar.' },
    aried: { name: 'Aride', aliases: ['Aried'], kind: 'past', bio: 'Ogier yazar Jalanda’nın babası ve Coiam’ın oğlu.' },
    coiam: { name: 'Coiam', kind: 'past', bio: 'Ogier yazar Jalanda’nın dedesi.' },
    moilin: { name: 'Mailin', aliases: ['Moilin'], kind: 'past', bio: 'Gölge Savaşı’nı konu alan bir incelemenin Ogier yazarı. Hamada’nın kızı ve Juendan’ın torunu.' },
    hamada: { name: 'Hamada', kind: 'past', bio: 'Ogier yazar Mailin’in annesi ve Juendan’ın kızı.' },
    juendan: { name: 'Juendan', kind: 'past', bio: 'Ogier yazar Mailin’in büyükannesi.' },
  },
  locations: [
    ...['perrin', 'faile', 'loial', 'moiraine', 'lan', 'jurah-haret'].map(id => [id, 'starInn']),
    ['dermid-ajala', 'ajalaSmithy'],
    ['be-lal', 'tearStreet', 'reported', 'Moiraine, Tear’da Yüksek Lord Samon adıyla bulunduğunu söyler.', { retainReport: true }],
  ],
  mentions: ['rand', 'ishamael', 'lanfear', 'lews-therin', 'sammael', 'gaul', 'jalanda', 'aried', 'coiam', 'moilin', 'hamada', 'juendan'],
};
