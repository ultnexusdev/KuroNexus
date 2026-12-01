const travelers = ['nynaeve', 'elayne', 'thom', 'juilin-sandar'];

export default {
  title: 'İncirler ve Fareler',
  place: 'mardecinMacuraShop',
  summary: 'Dört yolcu Mardecin’den bir arabayla ayrılır. Ronde Macura, Avi Shendar’ın güvercinliğine gider.',
  facts: {
    'ronde-macura': {
      bio: 'Mardecinli bir terzi ve Sarı Ajah’ın haber ağına bağlı bir muhbir. Beyaz Kule’deki bağlantısı Narenwin Barda’dır.',
    },
    'narenwin-barda': {
      name: 'Narenwin Barda',
      aliases: ['Narenwin', 'Narenwin Sedai'],
      bio: 'Beyaz Kule’deki bir Aes Sedai ve Ronde Macura’nın haber ağındaki bağlantısı.',
    },
    'avi-shendar': {
      name: 'Avi Shendar',
      aliases: ['Avi'],
      bio: 'Mardecinli bir güvercin yetiştiricisi. Güvercinliği Ronde Macura’nın haberleşme ağında kullanılır.',
    },
  },
  locations: [
    ...travelers.map(id => [id, 'mardecinMacuraShop']),
    ...travelers.map(id => [id, 'mardecinRoadOut', 'approximate']),
    ...['ronde-macura', 'avi-shendar'].map(id => [id, 'mardecinPigeonLoft']),
  ],
  mentions: ['narenwin-barda', 'elaida', 'lini-eltring'],
};
