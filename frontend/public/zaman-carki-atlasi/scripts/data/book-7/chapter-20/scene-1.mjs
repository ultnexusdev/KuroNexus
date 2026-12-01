export default {
  title: 'Desenler İçinde Desenler',
  place: 'shaidoEastOfDumai',
  summary: 'Sevanna ve yanındaki Bilgeler Dumai Kuyuları’nın doğusunda iki ziyaretçiyle buluşur.',
  facts: {
    sammael: {
      aliases: ['Tel Janin', 'Tel Janin Aellinsar', 'Caddar'],
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Eski adı Tel Janin Aellinsar’dır. Illian’ı yönetir ve Shaidolarla Caddar adıyla görüşür.',
    },
    graendal: {
      aliases: ['Basene', 'Leydi Basene', 'Maisia'],
      bio: 'Efsaneler Çağı’nda psikolog olan bir Terkedilmiş. Arad Doman’da Leydi Basene, Shaidoların karşısında Maisia adını kullanır.',
    },
  },
  locations: [
    ...['sevanna', 'rhiale', 'someryn', 'sammael', 'graendal'].map(id => [id, 'shaidoEastOfDumai', 'approximate']),
    ...['sammael', 'graendal'].map(id => [id, 'shaidoClearingDeparture']),
  ],
  mentions: ['desaine', 'therava', 'rand', 'mesaana', 'demandred', 'semirhage'],
};
