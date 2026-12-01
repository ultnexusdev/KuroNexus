export default {
  title: 'Caemlyn',
  place: 'queensBlessingLibrary',
  summary: 'Mat ile Thom Caemlyn’e varır. Mat mektubu saraya götürmenin bir yolunu arar.',
  facts: {
    coline: { name: 'Coline', bio: 'Caemlyn’de Basel Gill’in hanının aşçısı.' },
    gaebril: { name: 'Lord Gaebril', aliases: ['Gaebril'], bio: 'Andor Kraliçesi Morgase’ın yeni danışmanı.' },
    'gareth-bryne': { bio: 'Andor Kraliçesi’nin Muhafızları’nın görevden ayrılmış komutanı.' },
  },
  locations: [
    ...['mat', 'thom', 'basel-gill'].map(id => [id, 'queensBlessingLibrary']),
    ['coline', 'queensBlessingKitchen'],
    ['lamgwin', 'queensBlessing'],
  ],
  mentions: ['ramey', 'rand', 'tigraine', 'jain', 'gaebril', 'morgase', 'gareth-bryne', 'elayne', 'gawyn'],
};
