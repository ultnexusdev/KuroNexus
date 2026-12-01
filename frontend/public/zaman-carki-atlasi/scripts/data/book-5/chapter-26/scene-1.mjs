export default {
  title: 'Sallie Daera',
  place: 'salidarInn',
  summary: 'Min, Siuan, Leane ve Logain batı Altara’daki Salidar’a varır.',
  facts: {
    sheriam: { bio: 'Mavi Ajah mensubu Aes Sedai ve Beyaz Kule’nin eski Acemiler Hanımı. Salidar’da toplanan Aes Sedailer arasındadır.' },
    edesina: { name: 'Edesina', aliases: ['Edesina Sedai'], bio: 'Beyaz Kule’den ayrılıp Salidar’da toplanan Aes Sedailerden biri.' },
    'kiruna-nachiman': { name: 'Kiruna', aliases: ['Kiruna Sedai'], bio: 'Arafel kralının kız kardeşi. Salidar’da dört Muhafızıyla bulunan bir Aes Sedai.' },
  },
  locations: [
    ...['min', 'logain', 'faolain', 'edesina', 'kiruna-nachiman'].map(id => [id, 'salidarInn']),
    ...['siuan', 'leane', 'sheriam', 'carlinya', 'myrelle', 'anaiya'].map(id => [id, 'salidar']),
  ],
  mentions: ['saldaea-false-dragon'],
};
