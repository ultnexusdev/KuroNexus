export default {
  title: 'Tanchicolu Kadın',
  place: 'womanOfTanchicoInn',
  summary: 'Mat ve Thom, Tar Valon’daki handa buluşur ve Güneylimanı’na yönelir.',
  facts: {
    mada: { name: 'Mada', bio: 'Tar Valon’daki Tanchicolu Kadın Hanı’nın salon görevlisi.' },
    saal: { name: 'Saal', bio: 'Tar Valon’daki Tanchicolu Kadın Hanı’nın salon görevlisi.' },
    madel: { name: 'Kral Madel', aliases: ['Madel'], kind: 'lore', bio: 'Mara ve Üç Budala Kral masalındaki üç kraldan biri.' },
    orander: { name: 'Kral Orander', aliases: ['Orander'], kind: 'lore', bio: 'Mara ve Üç Budala Kral masalındaki üç kraldan biri.' },
    kadar: { name: 'Kral Kadar', aliases: ['Kadar'], kind: 'lore', bio: 'Mara ve Üç Budala Kral masalındaki üç kraldan biri.' },
  },
  locations: [
    ...['mada', 'saal'].map(id => [id, 'womanOfTanchicoInn']),
    ...['mat', 'thom'].map(id => [id, 'tarValonHarborRoad']),
  ],
  mentions: ['mara', 'madel', 'orander', 'kadar', 'rand', 'moiraine', 'morgase', 'dena'],
};
