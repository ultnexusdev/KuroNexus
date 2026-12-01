export default {
  title: 'Dokumacının Yanı',
  place: 'ebouDarReanneHouse',
  summary: 'Setalle, Nynaeve ve Elayne’i dokumacı dükkânının yanındaki evde Reanne’le tanıştırır.',
  facts: {
    reanne: {
      bio: 'Ebou Dar’da bir araya gelen ve Tek Güç’ü kullanabilen kadınların önderi.',
    },
    berowin: {
      name: 'Berowin',
      bio: 'Ebou Dar’daki Bilge Kadınlardan biri. Tek Güç’le alışılmadık derecede sağlam kalkanlar kurabilir.',
    },
    garenia: {
      name: 'Garenia',
      bio: 'Tek Güç’ü yönlendirebilen ve Ebou Dar’daki Bilge Kadınların çevresine dönen bir kadın. Zarya Alkaese’nin akrabası olduğunu söyler.',
    },
    alise: {
      name: 'Alise',
      bio: 'Reanne’in sözünü ettiği kadınların kullandığı çiftliği yöneten kişi.',
    },
  },
  locations: [
    ...['nynaeve', 'elayne', 'setalle-anan', 'reanne', 'berowin', 'garenia'].map(id => [id, 'ebouDarReanneHouse']),
    ['setalle-anan', 'ebouDar'],
    ...['nynaeve', 'elayne'].map(id => [id, 'ebouDarWeaverStreet']),
  ],
  mentions: ['alise', 'merilille', 'teslyn', 'egwene', 'nicola', 'sheriam', 'kiruna-nachiman', 'lelaine-akashi', 'romanda'],
};
