export default {
  title: 'Sorular',
  place: 'nynaeveTowerRoom',
  summary: 'Üç Kabuledilmiş, Verin’in verdiği kayıtları Nynaeve’in odasında inceler.',
  facts: {
    'amico-nagoyin': { name: 'Amico Nagoyin', aliases: ['Amico'], bio: 'Liandrin’le birlikte Beyaz Kule’den kaybolan Kara Ajah grubunun en genç Aes Sedai’si.' },
    'joiya-byir': { name: 'Joiya Byir', aliases: ['Joiya'], bio: 'Liandrin’le birlikte Beyaz Kule’den kaybolan Kara Ajah mensubu bir Aes Sedai.' },
    'rianna-andomeran': { name: 'Rianna', bio: 'Kara Ajah mensubu bir Aes Sedai. Siyah saçında, sol kulağının üstünde beyaz bir tutam vardır.' },
    'chesmal-emry': { name: 'Chesmal Emry', aliases: ['Chesmal'], bio: 'Kara Ajah mensubu bir Aes Sedai. Şifa konusundaki yeteneğiyle tanınır.' },
    'marillin-gemalphin': { name: 'Marillin Gemalphin', aliases: ['Marillin'], bio: 'Kara Ajah mensubu bir Aes Sedai. Kedilere ve yaralı hayvanlara düşkündür.' },
  },
  locations: [
    ...['nynaeve', 'elayne'].map(id => [id, 'nynaeveTowerRoom']),
    ...['egwene', 'faolain'].map(id => [id, 'towerAcceptedGallery']),
  ],
  mentions: [
    'verin', 'anaiya', 'rand', 'perrin', 'mat', 'bran', 'corianin', 'alanna', 'sheriam', 'elaida', 'else', 'siuan', 'liandrin',
    'amico-nagoyin', 'joiya-byir', 'rianna-andomeran', 'chesmal-emry', 'marillin-gemalphin',
  ],
};
