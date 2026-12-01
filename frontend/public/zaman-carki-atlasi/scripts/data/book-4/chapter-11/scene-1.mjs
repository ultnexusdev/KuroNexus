export default {
  title: 'Saklı Kalan',
  place: 'stoneEgweneRoom',
  summary: 'Egwene, Tear Taşı’ndaki odasından Düşler Dünyası’na geçer.',
  facts: {
    egwene: { bio: 'Bran ile Marin al’Vere’nin kızı ve Beyaz Kule’de bir Kabuledilmiş. Toprak akışlarında güçlüdür. Düşgören yeteneğiyle Düşler Dünyası’na yüzük kullanmadan girebilir.' },
    amys: { bio: 'Taardad Aiellerinin Dokuz Vadi boyundan bir Bilge ve Düşler Dünyası’nda deneyimli bir Düşgören.' },
    'jeaine-caide': { name: 'Jeaine Caide', aliases: ['Jeaine', 'Jeane Caide'], bio: 'Liandrin’le birlikte Beyaz Kule’den ayrılan Kara Ajah mensubu bir Aes Sedai.' },
  },
  locations: [
    ...['egwene', 'nynaeve', 'elayne', 'aviendha'].map(id => [id, 'stoneEgweneRoom']),
    ['amys', 'rhuidean', 'reported', 'Amys, Egwene’e fiziksel olarak Rhuidean’da bulunduğunu söyler.', { retainReport: true }],
  ],
  mentions: ['rand', 'corianin', 'amico-nagoyin', 'joiya-byir', 'liandrin', 'rianna-andomeran', 'chesmal-emry', 'jeaine-caide', 'saldaea-false-dragon', 'siuan', 'mat', 'perrin', 'galad', 'gawyn', 'alvere', 'birgitte'],
};
