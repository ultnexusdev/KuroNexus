export default {
  title: 'İlk Kıvılcımları Yelpazelerken',
  place: 'koreSpringsInn',
  summary: 'Tar Valon’dan çıkan grup Kore Pınarları’ndan güneye gider. Caemlyn’de Alteima, Morgase’ın sarayındadır.',
  facts: {
    min: { aliases: ['Min', 'Geyik ve Aslan’daki genç kadın', 'Elmindreda', 'Serenla'] },
    siuan: { aliases: ['Siuan', 'Siuan Sanche', 'Eski Amyrlin', 'Mara'] },
    leane: { aliases: ['Vakayiname Muhafızı', 'Amaena'] },
    logain: { aliases: ['Sahte Ejder', 'Dalyn'] },
    'gareth-bryne': {
      bio: 'Andor Kraliçesi’nin Muhafızları’nın eski komutanı ve Kore Pınarları’nın lordu.',
    },
  },
  locations: [
    ...['min', 'siuan', 'leane', 'gareth-bryne'].map(id => [id, 'koreSpringsInn']),
    ...['min', 'siuan', 'leane', 'logain'].map(id => [id, 'koreSpringsSouthRoad', 'approximate']),
    ['gareth-bryne', 'fourKingsRoadFromKore', 'approximate'],
    ...['alteima', 'morgase', 'gaebril', 'tallanvor'].map(id => [id, 'caemlynPalace']),
  ],
  mentions: ['laras', 'elaida', 'rand', 'tedosian', 'estanda'],
};
