export default {
  title: 'İşaret',
  place: 'mardecinMacuraShop',
  summary: 'Nynaeve ile Elayne Mardecin’e girer. Thom ve Juilin kasaba dışındaki kampta kalır.',
  facts: {
    'ronde-macura': {
      name: 'Ronde Macura',
      aliases: ['Ronde', 'Macura Hanım'],
      bio: 'Mardecinli bir terzi. Sarı Ajah’ın haberleşme işaretlerini bilir.',
    },
    shemerin: { name: 'Shemerin', aliases: ['Shemerin Sedai'], bio: 'Sarı Ajah mensubu, Nynaeve’in Beyaz Kule’den tanıdığı bir Aes Sedai.' },
    'lini-eltring': { name: 'Lini', bio: 'Elayne Trakand’ın çocukluk dadısı. Elayne onu öğütleri ve deyişleriyle hatırlar.' },
  },
  locations: [
    ...['thom', 'juilin-sandar'].map(id => [id, 'mardecinCamp', 'approximate']),
    ...['nynaeve', 'elayne', 'ronde-macura'].map(id => [id, 'mardecinMacuraShop']),
  ],
  mentions: [
    'rand', 'mat', 'perrin', 'egwene', 'amathera', 'liandrin', 'moghedien', 'pedron-niall',
    'taringail', 'aviendha', 'min', 'lan', 'moiraine', 'lini-eltring', 'shemerin',
  ],
};
