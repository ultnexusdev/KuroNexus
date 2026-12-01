const passengersAndCrew = ['elayne', 'nynaeve', 'thom', 'juilin-sandar', 'coine', 'jorin'];

export default {
  title: 'Rüzgâr Yükseliyor',
  place: 'wavedancerOffshore',
  summary: 'Dalgadansözü, Tear’dan ayrılıp Erinin Deltası üzerinden Fırtınalar Denizi’ne açılır.',
  facts: {
    jorin: { bio: 'Deniz Halkı’ndan Dalgadansözü gemisinin Rüzgârbulan’ı ve Coine’in kız kardeşi. Saidar’la rüzgârı ve denizi yönlendirebilir.' },
  },
  locations: passengersAndCrew.map(id => [
    id, 'wavedancerOffshore', 'approximate', 'Gemi Erinin’in ağzından güneybatıya açıldı. Bölüm sonunda kara görünmüyor.',
  ]),
  mentions: ['rand', 'lan', 'moiraine', 'artur'],
};
