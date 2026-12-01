export default {
  title: 'Kukla',
  place: 'salidarMarchAmyrlinTent',
  summary: 'Egwene, ordunun ikmalini ve Salidar’dan ayrılan Aes Sedaileri görüşür.',
  facts: {
    'seaine-herimon': {
      name: 'Seaine Herimon', aliases: ['Seaine'],
      bio: 'Beyaz Ajah mensubu bir Aes Sedai. Siuan Sanche’ın Amyrlin olması için adını öneren kişidir.',
    },
  },
  locations: [
    ...['egwene', 'sheriam', 'siuan', 'chesa'].map(id => [id, 'salidarMarchAmyrlinTent']),
  ],
  mentions: ['gareth-bryne', 'logain', 'romanda', 'lelaine-akashi', 'delana', 'moghedien', 'leane', 'elaida'],
};
