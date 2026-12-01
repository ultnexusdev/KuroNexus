export default {
  title: 'Üç Avcı',
  place: 'nynaeveTowerRoom',
  summary: 'Nynaeve’in odasında Elayne, Gawyn ve Galad’la karşılaşılır. Bölüm sonunda Elaida odaya girer.',
  facts: {
    coulin: { name: 'Coulin', aliases: ['Coulin Gaidin'], bio: 'Beyaz Kule’de Muhafız adaylarının eğitiminden sorumlu Silah Ustası.' },
    modrellein: { name: 'Kraliçe Modrellein', aliases: ['Modrellein'], kind: 'history', bio: 'Andor’un, Cuallin Dhen Savaşı’nda ordusuna önderlik etmiş eski kraliçesi.' },
  },
  locations: ['egwene', 'nynaeve', 'elayne', 'gawyn', 'galad', 'elaida'].map(id => [id, 'nynaeveTowerRoom']),
  mentions: ['coulin', 'modrellein', 'morgase', 'sheriam', 'siuan', 'mat'],
};
