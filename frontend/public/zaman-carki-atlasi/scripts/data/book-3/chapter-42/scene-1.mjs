export default {
  title: 'Porsuğu Yatıştırmak',
  place: 'easingTheBadger',
  summary: 'Perrin’in grubu Illian’da Porsuğu Yatıştırmak Hanı’na ulaşır.',
  facts: {
    moiraine: { aliases: ['Moiraine', 'Leydi Moiraine', 'Aes Sedai', 'Mari', 'Mari Hanım'] },
    adine: { name: 'Adine', bio: 'Moiraine’in, Nieda’nın haberlerini aldığını söylediği kişi.' },
    brend: { name: 'Lord Brend', aliases: ['Brend'], bio: 'Illian’daki Dokuzlar Konseyi’ne kışın katılan soylu.' },
  },
  locations: [
    ...['lan', 'perrin', 'loial', 'faile', 'nieda-sidoro', 'bili-illian'].map(id => [id, 'easingTheBadger']),
    ['moiraine', 'illianNightStreet', 'approximate', 'Moiraine gece handan ayrılır.'],
  ],
  mentions: ['adine', 'brend'],
};
