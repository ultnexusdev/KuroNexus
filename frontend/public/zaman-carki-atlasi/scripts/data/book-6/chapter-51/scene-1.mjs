export default {
  title: 'Kaçırma',
  place: 'cairhienEmbassyQuarters',
  summary: 'Beyaz Kule heyeti Rand’ı Güneş Sarayı’ndan götürür. Min de Bilgelerin kampından ayrıldıktan sonra ortadan kaybolur.',
  facts: {},
  locations: [
    ...['rand', 'sulin', 'faile', 'perrin', 'loial', 'nandera'].map(id => [id, 'cairhienSunPalaceQuarters']),
    ...['rand', 'bain', 'chiad', 'coiren', 'galina', 'katerine'].map(id => [id, 'cairhienSunPalaceHall']),
    ...['min', 'sorilea'].map(id => [id, 'cairhienWiseOnes']),
    ['min', 'cairhienMinMissing', 'reported', 'Sorilea, Min’in saraya giderken kaybolduğunu fark eder.',
      { retainReport: true }],
    ...['rand', 'galina', 'coiren', 'katerine'].map(id => [id, 'cairhienEmbassyQuarters']),
  ],
  mentions: ['alanna', 'amys', 'bair', 'berelain', 'moiraine', 'lews-therin', 'demandred', 'sammael'],
};
