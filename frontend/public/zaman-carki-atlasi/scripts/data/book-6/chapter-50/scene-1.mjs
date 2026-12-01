export default {
  title: 'Dikenler',
  place: 'cairhienSunPalaceQuarters',
  summary: 'Rand Cairhien’de dinlenir ve Beyaz Kule heyetinin görüşme isteğini sonunda kabul eder.',
  facts: {},
  locations: [
    ...['amys', 'bair', 'sorilea', 'berelain', 'somara', 'sulin'].map(id => [id, 'cairhienSunPalaceQuarters']),
    ...['rand', 'min', 'idrien-tarsin', 'herid-fel'].map(id => [id, 'cairhienSchool']),
    ...['min', 'rhuarc', 'gaul', 'selande', 'dobraine', 'maringil', 'colavaere', 'meilan']
      .map(id => [id, 'cairhienStreet']),
    ['herid-fel', 'cairhienHeridDeparture', 'approximate'],
    ...['perrin', 'loial'].map(id => [id, 'cairhienRoyalLibrary']),
    ...['bain', 'chiad', 'faile', 'rand'].map(id => [id, 'cairhienSunPalaceQuarters']),
    ['alanna', 'caemlynToCairhienRoute', 'reported', 'Rand, Muhafız bağından Alanna’nın Cairhien’e yaklaştığını çıkarır.',
      { retainReport: true }],
  ],
  mentions: ['coiren', 'gawyn', 'sevanna', 'merana', 'lews-therin', 'sammael', 'demandred'],
};
