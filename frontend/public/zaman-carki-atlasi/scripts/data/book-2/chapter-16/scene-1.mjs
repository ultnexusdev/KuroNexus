export default {
  title: 'Karanlığın Aynasında',
  place: 'mirrorFoothills',
  summary: 'Grup değişmiş bir zafer anıtını geçiyor. Rand, kendisini Selene diye tanıtan bir kadına yardım ediyor.',
  facts: {
    selene: { name: 'Selene', bio: 'Cairhien’den geldiğini söyleyen bir kadın. Geçit Taşları ve yansıma dünyalar hakkında bilgi sahibidir.' }
  },
  locations: ['rand', 'loial', 'hurin', 'selene'].map(id => [id, 'mirrorFoothills']),
  mentions: ['artur', 'ingtar', 'agelmar', 'egwene', 'nynaeve'],
};
