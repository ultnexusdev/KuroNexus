export default {
  title: 'Desenin Ağı',
  place: 'queensBlessingLibrary',
  summary: 'Mat odada dinlenirken Rand, Caemlyn’de kaldıkları hanın kütüphanesinde Loial’la tanışıyor.',
  facts: {
    loial: { name: 'Loial', aliases: ['Arent’in oğlu Loial', 'Ogier Loial'], bio: 'Arent’in oğlu, Halan’ın torunu olan genç bir Ogier. Ogier korularına ve uzak şehirlere ilgi duyar.' },
    arent: { name: 'Arent', bio: 'Ogier Loial’ın babası ve Halan’ın oğlu.' },
    halan: { name: 'Halan', bio: 'Ogier Loial’ın büyükbabası ve Arent’in babası.' },
    haman: { name: 'Yaşlı Haman', aliases: ['Haman', 'Elder Haman'], bio: 'Loial’ın tanıdığı bir Ogier ihtiyarı.' },
    willim: { name: 'Manechesli Willim', aliases: ['Willim of Maneches'], kind: 'past', bio: 'Loial’ın tanıdığı bir deneme kitabının yazarı.' },
  },
  locations: [
    ['rand', 'queensBlessingLibrary'], ['mat', 'queensBlessing'],
    ['loial', 'queensBlessingLibrary'], ['basel-gill', 'queensBlessing'],
  ],
  mentions: ['elaida', 'thom', 'arent', 'halan', 'haman', 'willim', 'jain'],
};
