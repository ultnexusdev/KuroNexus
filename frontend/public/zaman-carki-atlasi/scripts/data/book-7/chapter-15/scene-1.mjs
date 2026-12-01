export default {
  title: 'Böcekler',
  place: 'ebouDarChelsaineStudy',
  summary: 'Carridin, Chelsaine Sarayı’nda Ebou Dar’daki haber ağını kullanır ve beklenmedik bir ziyaretçiyle görüşür.',
  facts: {
    'mili-skane': {
      name: 'Mili Skane',
      aliases: ['Leydi Shiaine', 'Shiaine'],
      bio: 'Beyazköprü yakınlarında büyümüş bir Karanlıkdostu ve suikastçı. Leydi Shiaine adını kullanır. Ebou Dar’da Carridin’e bağlı bir hücreye önderlik eder.',
    },
    'old-cully': {
      name: 'İhtiyar Cully',
      aliases: ['Cully', 'Old Cully'],
      bio: 'Ebou Dar’da dilenci olarak tanınan, Carridin’e bağlı kıdemli bir Karanlıkdostu.',
    },
  },
  locations: [
    ...['jaichim-carridin', 'mili-skane', 'sammael'].map(id => [id, 'ebouDarChelsaineStudy']),
    ['mat', 'ebouDarChelsaineExterior'],
    ['sammael', 'sammaelAfterChelsaine'],
  ],
  mentions: ['pedron-niall', 'elayne', 'ishamael', 'old-cully'],
};
