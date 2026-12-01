export default {
  title: 'Sorgucular',
  place: 'stoneInterrogationRoom',
  summary: 'Tear Taşı’nda iki tutsak sorgulanır.',
  facts: {
    'amico-nagoyin': { bio: 'Liandrin’le birlikte Beyaz Kule’den ayrılan Kara Ajah mensubu. Tek Güç’le bağı kopmuştur.' },
    'joiya-byir': { bio: 'Gri Ajah mensubu olarak tanınan, Liandrin’le Beyaz Kule’den ayrılmış bir Kara Ajah üyesi.' },
    'temaile-kinderode': { name: 'Temaile', bio: 'Liandrin’le birlikte Beyaz Kule’den ayrılan Kara Ajah grubunun üyelerinden biri.' },
  },
  locations: [
    ...['egwene', 'nynaeve', 'aviendha', 'amico-nagoyin', 'joiya-byir', 'moiraine', 'elayne'].map(id => [
      id, 'stoneInterrogationRoom',
    ]),
  ],
  mentions: ['lan', 'liandrin', 'chesmal-emry', 'rianna-andomeran', 'temaile-kinderode', 'saldaea-false-dragon', 'rand'],
};
