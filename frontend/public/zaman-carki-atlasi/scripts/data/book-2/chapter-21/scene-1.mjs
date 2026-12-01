export default {
  title: 'Dokuz Halka',
  place: 'tremonsienInn',
  summary: 'Tremonsien’de bir Cairhienli subay Rand’a sorular sorar. Ertesi sabah yolculara Cairhien’e kadar bir birlik eşlik eder.',
  facts: {
    'maglin-madwen': { name: 'Maglin Madwen', aliases: ['Maglin', 'Madwen'], bio: 'Lugard kökenli Dokuz Halka Hanı işletmecisi ve Barin’in eşi.' },
    'barin-madwen': { name: 'Barin', aliases: ['Barin Madwen'], kind: 'history', bio: 'Maglin Madwen’in merhum eşi ve Dokuz Halka Hanı’nın eski sahibi.' },
    catrine: { name: 'Catrine', bio: 'Tremonsien’deki Dokuz Halka Hanı’nda servis görevlisi.' },
    lidan: { name: 'Lidan', bio: 'Tremonsien’deki Dokuz Halka Hanı’nın görevlilerinden.' },
    caredwain: { name: 'Caredwain Ana', aliases: ['Caredwain', 'Mother Caredwain'], bio: 'Tremonsien’de yaşayan bir şifacı.' },
    'aldrin-caldevwin': { name: 'Yüzbaşı Aldrin Caldevwin', aliases: ['Aldrin Caldevwin', 'Caldevwin'], bio: 'Tremonsien yakınındaki büyük heykelin kazısından sorumlu Cairhienli yüzbaşı.' },
    'elricain-tavolin': { name: 'Teğmen Elricain Tavolin', aliases: ['Elricain Tavolin', 'Tavolin'], bio: 'Cairhien ordusunda görevli bir teğmen.' },
  },
  locations: [
    ...['rand', 'loial', 'hurin', 'elricain-tavolin'].map(id => [id, 'tremonsienSouthRoad', 'approximate']),
    ...['maglin-madwen', 'catrine', 'lidan', 'aldrin-caldevwin', 'selene'].map(id => [id, 'tremonsienInn']),
    ['selene', 'seleneLeftInn', 'reported', 'Mektubundaki Cairhien, gitmeyi planladığı yer.'],
  ],
  mentions: ['gareth-bryne', 'galldrian', 'barin-madwen', 'caredwain'],
};
