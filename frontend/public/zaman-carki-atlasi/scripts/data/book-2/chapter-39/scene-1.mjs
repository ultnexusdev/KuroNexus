const travelers = ['egwene', 'nynaeve', 'min', 'elayne', 'liandrin'];

export default {
  title: 'Beyaz Kule’den Kaçış',
  place: 'waysTomanGate',
  summary: 'Grup Tar Valon’daki Ogier Korusu’ndan Yollar’a girer ve Toman Burnu çıkışına ulaşır.',
  facts: {
    takima: { name: 'Takima', bio: 'Beyaz Kule’de tarih öğreten Kahverengi Ajah mensubu Aes Sedai.' },
  },
  locations: [
    ...travelers.map(id => [id, 'tarValonGrove']),
    ...travelers.map(id => [id, 'waysTomanGate']),
    ['takima', 'tarValon'], ['irella', 'tarValon'], ['else', 'tarValon'],
  ],
  mentions: ['elaida', 'moiraine', 'machin-shin'],
};
