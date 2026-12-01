export default {
  title: 'Gölge’yle Yarış',
  place: 'queensBlessingLibrary',
  summary: 'Mat, Tear’a gitmek üzere Thom’la Caemlyn’de buluşur.',
  facts: {
    dyelin: { name: 'Leydi Dyelin', aliases: ['Dyelin'], bio: 'Morgase’ın kuzeni ve Andor tahtının veraset sırasında Elayne’den sonra gelen soylu.' },
    comar: { bio: 'Andor Kraliçesi’nin Muhafızları’nın eski subaylarından biri. Lord Gaebril’in emrindedir.' },
  },
  locations: [
    ['tallanvor', 'caemlynPalaceGate'],
    ['elber', 'caemlynPalaceGate'],
    ...['mat', 'thom', 'basel-gill'].map(id => [id, 'queensBlessingLibrary']),
  ],
  mentions: ['dyelin', 'gilda', 'coline', 'gaebril', 'sheriam', 'elaida', 'morgase', 'elayne', 'comar', 'tigraine'],
};
