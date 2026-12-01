export default {
  title: 'Çark’tan Hikâyeler',
  place: 'falDara',
  summary: 'Agelmar, Malkier’in düşüşünü ve Lan’ın geçmişini anlatıyor. Moiraine ile Lan, Padan Fain’i sorguluyor.',
  facts: {
    lan: { bio: 'Moiraine’in Muhafızı ve Yedi Kule’nin Lordu. Malkier’in son kralı al’Akir ile kraliçesi el’Leanna’nın oğlu.' },
    peddler: { bio: 'İki Nehir’de çerçi kimliğiyle tanınan bir Karanlıkdostu.' },
    'al-akir': { name: 'al’Akir', kind: 'history', bio: 'Malkier’in son kralı, el’Leanna’nın eşi ve Lan’ın babası.' },
    'el-leanna': { name: 'el’Leanna', kind: 'history', bio: 'Malkier kraliçesi, al’Akir’in eşi ve Lan’ın annesi.' },
    lain: { name: 'Lain', kind: 'history', bio: 'Malkier kralı al’Akir’in kardeşi, Breyan’ın eşi ve Isam’ın babası.' },
    breyan: { name: 'Breyan', kind: 'history', bio: 'Malkier kraliyet ailesinden, Lain’in eşi ve Isam’ın annesi.' },
    cowin: { name: 'Cowin Gemallan', aliases: ['Cowin Gemallan Fairheart', 'Fairheart'], kind: 'history', bio: 'Malkier’in bir zamanlar saygı gören savaşçısı ve gizli bir Karanlıkdostu.' },
    isam: { name: 'Isam', kind: 'history', bio: 'Malkier kraliyet ailesinden, Lain ile Breyan’ın oğlu.' },
    jain: { aliases: ['Jain', 'Gezgin Jain', 'Jain Uzakgezer', 'Jain Charin', 'Jain Farstrider', 'Jain Charin Farstrider', 'Uzakgezgin Jain']},
  },
  locations: [
    ['rand', 'falDaraHall'], ['mat', 'falDaraHall'], ['perrin', 'falDaraHall'], ['egwene', 'falDaraHall'],
    ['nynaeve', 'falDaraHall'], ['loial', 'falDaraHall'], ['agelmar', 'falDaraHall'],
    ['moiraine', 'falDaraHall'], ['lan', 'falDaraHall'], ['peddler', 'falDaraKeep'],
  ],
  mentions: ['al-akir', 'el-leanna', 'lain', 'breyan', 'cowin', 'isam', 'jain', 'baalzamon', 'machin-shin', 'dark'],
};
