export default {
  title: 'Kapanmaya Hazır Bir Tuzak',
  place: 'towerKitchens',
  summary: 'Siuan, Beyaz Kule’nin mutfaklarında Nynaeve’le konuşur.',
  facts: {
    laras: { name: 'Laras', aliases: ['Mutfakların Efendisi', 'Aşçıbaşı'], bio: 'Beyaz Kule’nin aşçıbaşısı ve mutfakların sorumlusu.' },
    alanna: { bio: 'Arafelli, Yeşil Ajah mensubu bir Aes Sedai.' },
    else: { bio: 'Grinwell ailesinin en büyük kızı. Beyaz Kule’de bir süre acemi olarak eğitim görmüştür.' },
  },
  locations: [
    ...['egwene', 'elayne', 'nynaeve', 'siuan', 'laras'].map(id => [id, 'towerKitchens']),
    ['else', 'elseSentHome', 'reported', 'Siuan, Else’in on gün önce Beyaz Kule’den evine gönderildiğini söylüyor.', { retainReport: true }],
  ],
  mentions: ['sheriam', 'verin', 'elaida', 'alanna', 'morgase'],
};
