export default {
  title: 'Beyaz Tüyler',
  place: 'ebouDarChelsaineExterior',
  summary: 'Mat, Gümüş Çayır’daki yarıştan ayrılıp tanıdık bir yüzü Chelsaine Sarayı’na kadar takip eder.',
  facts: {},
  locations: [
    ...['mat', 'nalesean', 'olver', 'juilin-sandar'].map(id => [id, 'ebouDarSilverCircuit']),
    ['mat', 'ebouDarChelsaineExterior'],
  ],
  mentions: ['setalle-anan', 'aviendha', 'elayne', 'nynaeve', 'birgitte', 'abell', 'thom', 'jaichim-carridin', 'rand'],
};
