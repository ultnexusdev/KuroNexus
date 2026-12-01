export default {
  title: 'Tuzakta',
  place: 'salidarInn',
  summary: 'Gareth Bryne Salidar’a girer ve buradaki Aes Sedailerle anlaşır.',
  facts: {
    'nuhel-dromand': { name: 'Nuhel Dromand', aliases: ['Nuhel', 'Dromand'] },
    'gareth-bryne': {
      bio: 'Andor’un eski başkomutanı ve Beş Büyük Komutandan biri. Salidar’daki Aes Sedailerin kuracağı ordunun komutasını üstlenir.',
    },
  },
  locations: [
    ...[
      'gareth-bryne', 'nuhel-dromand', 'logain', 'leane',
      'sheriam', 'anaiya', 'myrelle', 'carlinya', 'beonin', 'morvrin',
    ].map(id => [id, 'salidarInn']),
    ...['min', 'siuan'].map(id => [id, 'salidar']),
  ],
  mentions: ['ailron', 'elaida', 'joni-shagrin', 'barim-halle', 'rand'],
};
