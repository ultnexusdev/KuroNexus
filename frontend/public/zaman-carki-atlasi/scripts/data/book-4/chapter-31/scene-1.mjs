const shelter = ['faile', 'loial', 'gaul', 'bain', 'chiad', 'alvere', 'verin', 'alanna'];
const prisoners = ['natti-cauthon', 'bodewhin-cauthon', 'eldrin-cauthon', 'haral', 'alsbet'];

export default {
  title: 'Güvenceler',
  place: 'westwoodSickhouse',
  summary: 'Perrin Batıormanı’ndaki sığınakta Verin, Alanna, Tam ve Abell’le buluşur. Beyazpelerin kampı Gözlem Tepesi çevresinde görülür.',
  facts: {
    ihvon: { bio: 'Yeşil Ajah’tan Alanna Mosvani’nin Muhafızı.' },
    alanna: { bio: 'Arafelli, Yeşil Ajah mensubu bir Aes Sedai. Ihvon onun Muhafızıdır. Diğer Muhafızı Owein ölmüştür.' },
    owein: { name: 'Owein', kind: 'history', bio: 'Alanna Mosvani’nin İki Nehir’de ölen Muhafızı.' },
    'con-aybara': { name: 'Con Aybara', aliases: ['Con'], kind: 'history', bio: 'İki Nehirli çiftçi, Joslyn’in eşi ve Perrin’in babası.' },
    'joslyn-aybara': { name: 'Joslyn Aybara', kind: 'history', bio: 'İki Nehirli Aybara ailesinden, Con’un eşi ve Perrin’in annesi.' },
  },
  locations: [
    ...shelter.map(id => [id, 'westwoodSickhouse', 'approximate']),
    ...['ihvon', 'tomas', 'perrin', 'tam', 'abell'].map(id => [id, 'westwoodSickhousePath', 'approximate']),
    ...['dain-bornhald', 'jaret-byar', 'ordeith'].map(id => [id, 'watchHillWhitecloakCamp', 'approximate']),
    ...prisoners.map(id => [id, 'watchHillPrisoners', 'approximate']),
  ],
  mentions: [
    'egwene', 'elaida', 'rand', 'mat', 'sheriam', 'alviarin', 'owein', 'moiraine', 'siuan', 'leane',
    'slayer', 'raen', 'geofram', 'pedron-niall', 'con-aybara', 'joslyn-aybara',
  ],
};
