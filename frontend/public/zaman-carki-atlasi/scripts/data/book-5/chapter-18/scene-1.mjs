export default {
  title: 'Karanlıkta Bir Köpek',
  place: 'amadorAreneHouse',
  summary: 'Liandrin ve Kara Ajah grubu Amador’da Arene ailesinin evinde toplanır.',
  facts: {
    'jorin-arene': { name: 'Jorin Arene', aliases: ['Jorin'], bio: 'Amadorlu varlıklı bir tüccar, Amellia Arene’nin eşi ve bir Karanlıkdostu.' },
    'amellia-arene': { name: 'Amellia Arene', aliases: ['Amellia'], bio: 'Amador’da Kara Ajah grubunu barındıran Karanlıkdostu. Jorin Arene’nin eşidir.' },
    moghedien: {
      aliases: ['Gyldin'],
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Tanchico’da Gyldin adını kullanarak Kara Ajah grubunun kaldığı eve girmiştir.',
    },
  },
  redirects: { gyldin: 'moghedien' },
  locations: [
    'liandrin', 'moghedien', 'jorin-arene', 'amellia-arene', 'eldrith', 'marillin-gemalphin',
    'jeaine-caide', 'asne', 'rianna-andomeran', 'temaile-kinderode', 'chesmal-emry',
  ].map(id => [id, 'amadorAreneHouse']),
  mentions: ['elaida', 'siuan', 'egwene', 'elayne', 'nynaeve'],
};
