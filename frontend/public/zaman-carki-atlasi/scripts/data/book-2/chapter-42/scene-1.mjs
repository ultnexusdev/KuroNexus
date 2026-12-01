export default {
  title: 'Falme',
  place: 'falmeDamaneQuarters',
  summary: 'Falme’de Nynaeve ile Elayne ve Egwene ile Min ayrı yerlerde görülür.',
  facts: {
    egwene: { aliases: ['Egwene', 'Tuli'], bio: 'İki Nehirli Beyaz Kule acemisi ve Seanchanların elindeki damane. Toprak akışlarında güçlüdür. Renna ona Tuli adını verir.' },
    mulaen: { name: 'Mulaen', bio: 'Falme’de damanelerin tutulduğu binaları yöneten Seanchanlı.' },
    ryma: { name: 'Ryma', aliases: ['Pura'], bio: 'Sarı Ajah mensubu Aes Sedai. Seanchanların elinde Pura adıyla tutulan bir damane.' },
  },
  locations: [
    ...['nynaeve', 'elayne', 'peddler'].map(id => [id, 'falmeStreet']),
    ...['egwene', 'min', 'renna'].map(id => [id, 'falmeDamaneQuarters']),
    ['mulaen', 'falmeDamaneQuarters', 'reported', 'Egwene, Mulaen’in burada yönetici olduğunu söylüyor.', { retainReport: true }],
    ['ryma', 'falmeDamaneQuarters', 'reported', 'Egwene, Ryma’nın burada damane olarak tutulduğunu anlatıyor.', { retainReport: true }],
  ],
  mentions: ['rand', 'perrin', 'mat', 'galad'],
};
