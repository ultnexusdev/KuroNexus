export default {
  title: 'Yüzüğün Bedeli',
  place: 'towerTestingChamber',
  summary: 'Egwene, Kabuledilmiş sınaması için Beyaz Kule’deki üç kemere girer.',
  facts: {
    'trial-joiya': { name: 'Joiya, sınamadaki çocuk', aliases: ['Joiya'], kind: 'lore', bio: 'Egwene’in ilk kemerde gördüğü yaşamda kızı olan çocuk.' },
    'jaim-dawtry': { name: 'Jaim Dawtry', aliases: ['Jaim'], kind: 'lore', bio: 'Egwene’in ilk kemerdeki İki Nehir sahnesinde adı geçen kişi.' },
    beldeine: { name: 'Beldeine', kind: 'lore', bio: 'Egwene’in üçüncü kemerde gördüğü yaşamda Yeşil Ajah’tan bir Aes Sedai ve Vakayiname Muhafızı.' },
    gyldan: { name: 'Gyldan', kind: 'lore', bio: 'Egwene’in üçüncü kemerde gördüğü yaşamda Elaida’ya yakın bir Aes Sedai.' },
  },
  locations: ['egwene', 'sheriam', 'elaida', 'alanna'].map(id => [id, 'towerTestingChamber']),
  mentions: ['siuan', 'elayne', 'nynaeve', 'verin', 'rand', 'tam', 'trial-joiya', 'jaim-dawtry', 'beldeine', 'gyldan', 'guaire', 'raolin'],
};
