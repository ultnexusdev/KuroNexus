export default {
  title: 'Dağlardan Çıkış',
  place: 'jarra',
  summary: 'Puslu Dağlar’dan inen grup Ghealdan’da Jarra’ya ulaşır.',
  facts: {
    myrelle: { bio: 'Yeşil Ajah mensubu Aes Sedai. Moiraine’le, ölümü hâlinde Lan’ın Muhafız bağını devralmak üzere anlaşmıştır.' },
  },
  locations: ['moiraine', 'lan', 'perrin', 'loial'].map(id => [id, 'jarra']),
  mentions: ['rand', 'myrelle'],
};
