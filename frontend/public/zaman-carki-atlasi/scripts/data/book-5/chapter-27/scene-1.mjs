const council = ['anaiya', 'sheriam', 'carlinya', 'myrelle', 'beonin', 'morvrin'];

export default {
  title: 'Çekingenlik Denemeleri',
  place: 'salidarCouncil',
  summary: 'Salidar’daki Aes Sedailer Siuan ile Leane’i dinler. Gareth Bryne’ın yaklaştığı bildirilir.',
  facts: {
    beonin: { name: 'Beonin', aliases: ['Beonin Sedai'], bio: 'Salidar’da toplanan Aes Sedailerin karar görüşmelerine katılan bir Aes Sedai.' },
    morvrin: { name: 'Morvrin', aliases: ['Morvrin Sedai'], bio: 'Salidar’da toplanan Aes Sedailerin karar görüşmelerine katılan bir Aes Sedai.' },
    aeldene: { name: 'Aeldene', bio: 'Mavi Ajah’ın haber ağından sorumlu Aes Sedai.' },
    'bera-harkin': { name: 'Bera Harkin', aliases: ['Bera', 'Bera Sedai'], bio: 'Salidar’daki Aes Sedailerden biri. Kiruna’yla birlikte Rand’ı aramakla görevlendirilir.' },
    'nuhel-dromand': { name: 'Nuhel', bio: 'Salidar’daki Muhafızlardan biri. Batı Diyarları’nın önde gelen komutanlarını tanır.' },
    'rodel-ituralde': { name: 'Rodel Ituralde', aliases: ['Ituralde'], bio: 'Arad Domanlı bir asker ve yaşayan Beş Büyük Komutandan biri.' },
    'kiruna-nachiman': {
      name: 'Kiruna Nachiman',
      aliases: ['Kiruna', 'Kiruna Sedai'],
    },
    'gareth-bryne': { bio: 'Andor Kraliçesi’nin Muhafızları’nın eski komutanı, Kore Pınarları’nın lordu ve yaşayan Beş Büyük Komutandan biri.' },
  },
  locations: [
    ...['siuan', 'leane', 'nuhel-dromand', ...council].map(id => [id, 'salidarCouncil']),
    ['gareth-bryne', 'salidarApproach', 'reported', 'Nuhel, Salidar’a yaklaşan askerlerin başında Gareth Bryne’ın olduğunu bildirir.'],
  ],
  mentions: [
    'elaida', 'rand', 'moiraine', 'aeldene', 'logain', 'gitara-moroso', 'kiruna-nachiman',
    'bera-harkin', 'morgase', 'agelmar', 'davram-bashere', 'pedron-niall', 'rodel-ituralde',
  ],
};
