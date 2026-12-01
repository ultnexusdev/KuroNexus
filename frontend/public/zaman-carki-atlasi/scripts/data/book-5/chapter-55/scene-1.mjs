export default {
  title: 'İplikler Yanıyor',
  place: 'caemlynPalaceCourtyard',
  summary: 'Çatışma saraydan Tel’aran’rhiod’a taşınır. Bölüm sonunda Rand yeniden fiziksel saraydadır.',
  facts: {
    rahvin: {
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Lord Gaebril adıyla Andor Kraliçesi Morgase’ın danışmanıydı. Caemlyn sarayının Tel’aran’rhiod’daki yansımasında ölür.',
    },
  },
  locations: [
    ...['rand', 'rahvin'].map(id => [id, 'caemlynPalaceCorridors']),
    ...['rand', 'rahvin'].map(id => [id, 'caemlynPalaceInDream']),
    ...['rand', 'mat', 'aviendha', 'asmodean', 'bael', 'sulin'].map(id => [id, 'caemlynPalaceCourtyard']),
  ],
  mentions: ['lews-therin', 'ilyena', 'nynaeve', 'moghedien', 'egwene', 'elayne', 'lan', 'birgitte', 'faolain', 'siuan'],
};
