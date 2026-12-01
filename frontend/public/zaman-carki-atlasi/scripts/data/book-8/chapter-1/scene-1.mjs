export const aesSedai = ['merilille', 'vandene', 'adeleas', 'sareitha-tomares', 'careane-fransi'];
export const entourage = [
  'elayne', 'nynaeve', 'aviendha', 'birgitte', 'lan', ...aesSedai,
  'reanne', 'sumeko', 'kirstian', 'ispan', 'renaile-din-calon', 'dorile-din-eiran',
];

export default {
  title: 'Pazarlığa Uymak',
  place: 'ebouDarStableyard',
  summary: 'Aviendha ve yanındakiler Ebou Dar’dan ayrılmak için Tarasin Sarayı’nın ahır avlusunda bir geçit açar.',
  facts: {
    kirstian: {
      name: 'Kirstian',
      bio: 'Ebou Dar’daki Kandaşlardan, Reanne Corly’nin grubunda yer alan ve Tek Güç’ü yönlendirebilen bir kadın.',
    },
  },
  locations: [
    ['teslyn', 'ebouDarTarasinPalace'],
    ...entourage.map(id => [id, 'ebouDarStableyard']),
    ...['lan', 'birgitte', ...aesSedai, 'elayne', 'nynaeve'].map(id => [id, 'ebouDarGatewayDeparture']),
  ],
  mentions: ['mat', 'olver', 'joline', 'moghedien', 'gholam'],
};
