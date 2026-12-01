export default {
  title: 'Zihin Tuzağı',
  place: 'moridinUnknownRoom',
  summary: 'Moghedien, Kıyamet Çukuru’na götürülüşünü hatırlar. Uyandığında konumu bilinmeyen bir hücrededir.',
  facts: {
    moghedien: {
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Tanchico’da Gyldin, Salidar’da Marigan adını kullanmıştır. Zihin tuzağı Moridin’in elindedir.',
    },
    moridin: {
      name: 'Moridin',
      bio: 'Gerçek Güç’ü kullanabilen, Gölge’ye bağlı bir adam. Moghedien’in zihin tuzağını elinde tutar.',
    },
  },
  locations: [
    ...['moghedien', 'shaidar-haran'].map(id => [
      id, 'shayolGhulPit', 'confirmed', 'Moghedien’in hatırladığı önceki olayın konumu.',
    ]),
    ...['moghedien', 'shaidar-haran'].map(id => [id, 'moghedienDoorlessCell']),
    ...['moghedien', 'moridin'].map(id => [id, 'moridinUnknownRoom']),
  ],
  mentions: ['arangar', 'mesaana', 'graendal', 'rand'],
};
