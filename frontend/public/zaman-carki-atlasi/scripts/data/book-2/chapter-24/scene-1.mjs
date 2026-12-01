export default {
  title: 'Yeni Dostlar ve Eski Düşmanlar',
  place: 'towerGrounds',
  summary: 'Egwene Beyaz Kule’de Elayne ve Min’le buluşur. Elaida, Min’e Rand hakkında sorular sorar.',
  facts: {
    egwene: { bio: 'Bran ile Marin al’Vere’nin kızı. Emond Meydanı’ndan gelen bir Beyaz Kule acemisi.' },
    elayne: { bio: 'Andor tahtının veliahtı ve Kraliçe Morgase’ın kızı. Beyaz Kule’de acemi olarak eğitim görür.' },
    pedra: { name: 'Pedra', bio: 'Beyaz Kule’de acemilikten sonraki eğitim derecesinde bulunan öğrenci.' },
    else: { bio: 'Grinwell ailesinin en büyük kızı. Aes Sedai olmak için Beyaz Kule’de eğitim görür.' }
  },
  locations: [
    ['pedra', 'towerNoviceRooms'],
    ...['egwene', 'elayne', 'min', 'elaida', 'logain', 'galad', 'gawyn'].map(id => [id, 'towerGrounds']),
    ['else', 'tarValon', 'reported', 'Elayne, Else’in eğitim için Tar Valon’a geldiğini söylüyor.', { retainReport: true }],
  ],
  mentions: ['nynaeve', 'sheriam', 'rand', 'mat', 'fitch', 'morgase', 'moiraine', 'almen-bunt'],
};
