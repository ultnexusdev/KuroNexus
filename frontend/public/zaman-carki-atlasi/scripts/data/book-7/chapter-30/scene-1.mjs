export default {
  title: 'İlk Kupa',
  place: 'ebouDarTarasinPalace',
  summary: 'Elayne Tarasin Sarayı’nda Aes Sedailerle görüşür. Şehrin başka bir yerinde Nynaeve bir tekneye biner.',
  facts: {
    'careane-fransi': {
      name: 'Careane Fransi', aliases: ['Careane'],
      bio: 'Yeşil Ajah mensubu bir Aes Sedai. Ebou Dar’da Elayne’in birlikte çalıştığı beş Aes Sedaiden biri.',
    },
  },
  locations: [
    ...['elayne', 'nalesean', 'merilille', 'vandene', 'adeleas', 'sareitha-tomares', 'careane-fransi']
      .map(id => [id, 'ebouDarTarasinPalace']),
    ['birgitte', 'ebouDarRoseOfEldar', 'reported', 'Nalesean, Birgitte’in gözetlemeye devam etmek için kaldığını bildirir.'],
    ['moghedien', 'ebouDarOarsmansPride'],
    ['nynaeve', 'ebouDarNynaeveBoat'],
    ['nynaeve', 'nynaeveAfterBoat'],
  ],
  mentions: ['mat', 'tylin', 'jaichim-carridin', 'morgase', 'pedron-niall', 'moridin', 'falion', 'ispan'],
};
