export default {
  title: 'Haber Cairhien’e Geliyor',
  place: 'cairhienSunPalaceQuarters',
  summary: 'Rand, Güneş Sarayı’nda Kule’den gelen mektupları ve Mat’in Andor’dan getirdiği haberi değerlendirir.',
  facts: {
    selande: { name: 'Selande', bio: 'Cairhien saray çevresinden, Leydi Colavaere’nin yakınındaki genç bir soylu.' },
    rahvin: {
      aliases: ['Gaebril', 'Lord Gaebril'],
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Lord Gaebril adıyla Andor Kraliçesi Morgase’ın danışmanı olarak Caemlyn’e yerleşmiştir. Mat’in getirdiği habere göre Andor ve Cairhien tahtlarında hak iddia eder.',
    },
    melindhra: {
      bio: 'Shaido klanının Jumai boyundan bir Mızrağın Kızı ve Karanlıkdostu. Mat Cauthon’la yakınlaşmıştır. Cairhien’de onunla çatışırken ölür.',
    },
  },
  redirects: { gaebril: 'rahvin' },
  locations: [
    ...['asmodean', 'meilan', 'torean', 'dobraine', 'maringil', 'colavaere', 'selande']
      .map(id => [id, 'cairhienSunPalaceHall']),
    ...['rand', 'moiraine', 'egwene', 'aviendha', 'mat', 'melindhra']
      .map(id => [id, 'cairhienSunPalaceQuarters']),
    ['hadnan-kadere', 'cairhienDockWagons', 'reported', 'Melindhra, rıhtım tarafında Tar Valon’a gidecek gemi aradığını söyler.'],
    ['rahvin', 'caemlynPalace', 'reported', 'Rand, Rahvin’in Caemlyn’de olduğunu düşünür.'],
  ],
  mentions: [
    'berelain', 'perrin', 'masema', 'elaida', 'alviarin', 'talmanes', 'nalesean',
    'daerid', 'aemon', 'morgase', 'elayne', 'ilyena', 'semirhage', 'graendal', 'lanfear',
    'amys', 'artur', 'weiramon', 'sammael', 'bael', 'rhuarc', 'dark',
  ],
};
