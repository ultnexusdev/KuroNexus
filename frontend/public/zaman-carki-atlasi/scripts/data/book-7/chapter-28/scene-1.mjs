export default {
  title: 'Ekmek Peynir',
  place: 'ebouDarMatRooms',
  summary: 'Mat ve Olver Tarasin Sarayı’na taşınır. Kandaşların evi Eldar Gülü’nden izlenir.',
  facts: {},
  locations: [
    ...['mat', 'olver', 'tylin', 'elayne', 'nynaeve'].map(id => [id, 'ebouDarMatRooms']),
    ['harnan', 'ebouDarPalaceBarracks'],
    ...['mat', 'nalesean', 'thom', 'juilin-sandar', 'harnan', 'birgitte'].map(id => [id, 'ebouDarRoseOfEldar']),
    ['chel-vanin', 'ebouDarChelsaineExterior', 'reported', 'Vanin, Carridin’in sarayını gözetlediğini Mat’e anlatır.'],
    ['chel-vanin', 'ebouDarMatRooms'],
    ['aviendha', 'ebouDarChelsaineExterior', 'reported', 'Vanin, Carridin’in sarayını izlerken Aviendha’yı gördüğünü bildirir.'],
    ['mat', 'ebouDarMatRooms'],
  ],
  mentions: ['setalle-anan', 'reanne', 'jaichim-carridin'],
};
