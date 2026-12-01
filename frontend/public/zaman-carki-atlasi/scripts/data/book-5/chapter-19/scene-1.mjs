const riders = ['morgase', 'lini-eltring', 'tallanvor', 'basel-gill', 'lamgwin', 'breane-taborwin'];

export default {
  title: 'Anılar',
  place: 'caemlynKoreRoad',
  summary: 'Morgase ve yanındakiler Caemlyn’den ayrılır. Aynı bölümde Tar Valon’daki Beyaz Kule deposu görülür.',
  facts: {
    'breane-taborwin': { bio: 'Taborwin Hanesi’ne mensup Cairhienli bir soylu ve Lamgwin Dorn’un yol arkadaşı.' },
    'maighdin-trakand': {
      name: 'Maighdin Trakand', aliases: ['Maighdin'], kind: 'history',
      bio: 'Morgase Trakand’ın annesi ve Elayne ile Gawyn’in anneannesi.',
    },
    'lini-eltring': { bio: 'Maighdin, Morgase ve Elayne olmak üzere üç kuşak Trakand kadınının dadısı.' },
    alviarin: {
      bio: 'Beyaz Ajah mensubu olarak tanınan Aes Sedai ve Elaida’nın Vakayiname Muhafızı. Gizlice Kara Ajah’a bağlıdır.',
    },
  },
  locations: [
    ['gaebril', 'caemlynPalace'],
    ...riders.map(id => [id, 'caemlynKoreRoad', 'approximate']),
    ...['peddler', 'alviarin'].map(id => [id, 'towerDangerousItemsStore']),
    ['peddler', 'leftTarValonIsland'],
  ],
  mentions: ['gaebril', 'elayne', 'maighdin-trakand', 'alteima', 'taringail', 'thom', 'gareth-bryne', 'tigraine', 'rand'],
};
