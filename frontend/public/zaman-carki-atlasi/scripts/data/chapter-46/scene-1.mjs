export default {
  title: 'Fal Dara',
  place: 'falDara',
  summary: 'Grup Fal Dara kalesine varıyor. Agelmar yolcuları ağırlarken Ingtar, kaleye girmeye çalışırken yakalanan birini getiriyor.',
  facts: {
    lan: { aliases: ['Lan', 'Andra', 'al’Lan Mandragoran', 'Yedi Kule’nin Lordu', 'Dai Shan']},
    agelmar: { name: 'Agelmar Jagad', aliases: ['Agelmar', 'Lord Agelmar'], bio: 'Shienar ordularının komutanı, Fal Dara Lordu ve Batı Toprakları’nın Beş Büyük Komutanı’ndan biri.' },
    ragan: { name: 'Ragan', bio: 'Fal Dara’da görevli Shienarlı asker.' },
    ingtar: { name: 'Ingtar', bio: 'Fal Dara’nın Shienarlı subaylarından biri.' }
  },
  locations: [
    ['rand', 'falDaraHall'], ['mat', 'falDaraHall'], ['perrin', 'falDaraHall'], ['egwene', 'falDaraHall'],
    ['nynaeve', 'falDaraHall'], ['moiraine', 'falDaraHall'], ['lan', 'falDaraHall'], ['loial', 'falDaraHall'],
    ['agelmar', 'falDaraHall'], ['ingtar', 'falDaraHall'], ['ragan', 'falDara'], ['peddler', 'falDaraKeep']
  ],
  mentions: ['arent', 'haman', 'green-man', 'min', 'baalzamon', 'dark'],
};
