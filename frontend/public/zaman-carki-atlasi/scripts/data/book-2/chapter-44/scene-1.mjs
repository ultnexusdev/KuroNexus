export default {
  title: 'Beş Kişi Yola Çıkacak',
  place: 'falmeHuntCamp',
  summary: 'Keşif grubu Ingtar’ın kampına döner. Beyazpelerinler Falme yakınlarındaki ayrı bir köyü tutar.',
  facts: {},
  locations: [
    ...['rand', 'perrin', 'mat', 'hurin', 'ingtar', 'verin', 'loial', 'uno'].map(id => [id, 'falmeHuntCamp', 'approximate']),
    ...['geofram', 'jaret-byar'].map(id => [id, 'falmeWhitecloakVillage', 'approximate']),
    ...['dain-bornhald', 'eamon-valda'].map(id => [
      id, 'tarValonVicinity', 'reported', 'Geofram Bornhald onları Tar Valon çevresinde tarif ediyor.', { retainReport: true },
    ]),
  ],
  mentions: ['peddler', 'pedron-niall'],
};
