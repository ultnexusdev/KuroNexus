export default {
  title: 'Ağ Daralıyor',
  place: 'caemlynPalaceGate',
  summary: 'Rand, Elayne ve Gawyn’le saray bahçesinde tanışıyor. Morgase onu dinleyip gitmesine izin veriyor.',
  facts: {
    elayne: { name: 'Elayne Trakand', aliases: ['Elayne', 'Andor’un veliahtı']},
    gawyn: { name: 'Gawyn Trakand', aliases: ['Gawyn']},
    galad: { name: 'Galad Damodred', aliases: ['Galad', 'Galadedrid Damodred'], bio: 'Elayne ve Gawyn’in üvey kardeşi, Damodred Hanesi’ne mensup bir soylu.' },
    morgase: { name: 'Kraliçe Morgase Trakand', aliases: ['Morgase', 'Morgase Trakand']},
    elaida: { name: 'Elaida', aliases: ['Elaida Sedai']},
    'lini-eltring': { name: 'Lini', aliases: ['Lini Eltring'], bio: 'Andor kraliyet hanesinin dadısı.' },
    tallanvor: { name: 'Tallanvor', bio: 'Andor kraliyet sarayında görevli bir muhafız subayı.' }
  },
  locations: [
    ['rand', 'caemlynPalaceGate'], ['elayne', 'caemlynPalaceGate'], ['gawyn', 'caemlynPalaceGate'],
    ['galad', 'caemlynPalaceGarden'], ['morgase', 'caemlynPalace'], ['elaida', 'caemlynPalace'],
    ['gareth-bryne', 'caemlynPalace'], ['tallanvor', 'caemlynPalaceGate'],
  ],
  mentions: ['lini-eltring', 'logain'],
};
