export default {
  title: 'Gölgeden Örülmüş İplikler',
  place: 'graendalPalace',
  summary: 'Sammael Arad Doman’da Graendal’ı ziyaret edip Illian’a döner. Semirhage’in bulunduğu taş odanın yeri açıklanmaz.',
  facts: {
    graendal: {
      aliases: ['Basene', 'Leydi Basene'],
      bio: 'Efsaneler Çağı’nda psikolog olan bir Terkedilmiş. Arad Doman’da Leydi Basene kimliğini kullanır.',
    },
    semirhage: {
      bio: 'Efsaneler Çağı’nda şifacı olan bir Terkedilmiş. Hastalarına işkence ettiği ortaya çıktıktan sonra Gölge’ye katılan ilk kişilerden biridir.',
    },
    'cabriana-mecandes': {
      name: 'Cabriana Mecandes', aliases: ['Cabriana'],
      bio: 'Shaidar Haran’ın emriyle yakalanan ve Semirhage’in sorguladığı Aes Sedai.',
    },
  },
  locations: [
    ...['graendal', 'sammael'].map(id => [id, 'graendalPalace', 'approximate']),
    ['sammael', 'illian'],
    ['mesaana', 'tarValon', 'reported', 'Graendal, Mesaana’nın Beyaz Kule’de ne kadar zamandır bulunduğunu merak eder.'],
    ...['semirhage', 'shaidar-haran', 'cabriana-mecandes'].map(id => [id, 'unknownStoneChamber']),
  ],
  mentions: [
    'demandred', 'lews-therin', 'rand', 'ishamael', 'dark', 'asmodean', 'lanfear',
    'moghedien', 'aginor', 'balthamel', 'be-lal', 'rahvin', 'rodel-ituralde',
  ],
};
