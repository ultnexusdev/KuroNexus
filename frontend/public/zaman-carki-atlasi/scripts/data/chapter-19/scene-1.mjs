export default {
  title: 'Gölgenin Beklediği Yer',
  place: 'shadarCamp',
  summary: 'Üç genç şehirde Mordeth’le karşılaşıyor. Dönüşlerinde Moiraine, Aridhol’un geçmişini anlatıyor.',
  facts: {
    mordeth: { name: 'Mordeth', bio: 'Aridhol’un eski kralı Balwen Mayel’in gölgesi olmayan danışmanı.' },
    mashadar: { name: 'Mashadar', kind: 'lore', bio: 'Bir zamanlar Aridhol adıyla bilinen Shadar Logoth’un Gölge’yle savaşırken büyüttüğü nefret, kuşku ve merhametsizlikten doğan, kendi bilinci olmayan ölümcül bir sis varlığı. Geceleri sokaklarda dolaşır ve dokunduğu canlıları öldürür.' },
    thorin: { name: 'Thorin al Toren al Ban', aliases: ['Kral Thorin'], kind: 'history', bio: 'Aridhol’u Balwen’in yönettiği dönemde Manetheren kralı ve Caar’ın babası.' },
    balwen: { name: 'Balwen Mayel', aliases: ['Kral Balwen'], kind: 'history', bio: 'Aridhol’un eski kralı ve Mordeth’in danışmanlık yaptığı hükümdar.' },
    caar: { name: 'Tek Elli Caar', aliases: ['Caar', 'Prens Caar', 'Caar One-Hand'], kind: 'history', bio: 'Manetheren kralı Thorin’in oğlu ve sınırboylu Rhea’nın eşi.' },
    rhea: { name: 'Rhea', kind: 'history', bio: 'Sınırboylarından, Manetheren prensi Caar’la evlenen kadın.' },
  },
  locations: [
    ['rand', 'shadarCamp'], ['mat', 'shadarCamp'], ['perrin', 'shadarCamp'],
    ['moiraine', 'shadarCamp'], ['thom', 'shadarCamp'], ['egwene', 'shadarCamp'],
    ['nynaeve', 'shadarCamp'], ['lan', 'shadarStreets', 'approximate'],
    ['mordeth', 'shadarCellar', 'confirmed', 'Gençler onu en son mahzende, duvardaki bir aralığa doğru kaçarken görüyor.'],
  ],
  mentions: ['mashadar', 'thorin', 'balwen', 'caar', 'rhea'],
};
