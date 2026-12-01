export default {
  title: 'Kararlar ve Hayaletler',
  place: 'queensBlessing',
  summary: 'Loial, Yollar’ın geçmişini ve tehlikesini anlatıyor, ardından gruba rehberlik etmeyi kabul ediyor.',
  facts: {
    moiraine: { bio: 'Mavi Ajah mensubu bir Aes Sedai. Lan Mandragoran onun Muhafızıdır. Baerlon’da Alys adını kullanır.' },
    'machin-shin': { name: 'Machin Shin', aliases: ['Kara Rüzgâr', 'Kara Rüzgar', 'Black Wind'], kind: 'lore', bio: 'Yollar’ın bozulmasından sonra ortaya çıkan ve yolcular için ölümcül bir tehdit olan Kara Rüzgâr.' },
  },
  locations: [
    ['rand', 'queensBlessingAttic'], ['mat', 'queensBlessingAttic'], ['moiraine', 'queensBlessingAttic'],
    ['loial', 'queensBlessing'], ['lan', 'queensBlessing'], ['perrin', 'queensBlessing'],
    ['egwene', 'queensBlessing'], ['nynaeve', 'queensBlessing'],
  ],
  mentions: ['machin-shin', 'min', 'haman', 'green-man', 'dark', 'baalzamon'],
};
