export default {
  title: 'Gölgenin İçinden Bir Mesaj',
  place: 'caemlynPalace',
  summary: 'Mat, Caemlyn’deki saraya girip Elayne’in mektubunu Kraliçe Morgase’a ulaştırır.',
  facts: {
    comar: { name: 'Lord Comar', aliases: ['Comar'], bio: 'Lord Gaebril’in emirlerini alan Andorlu bir adam.' },
    elber: { name: 'Elber', bio: 'Caemlyn’de kraliyet sarayının ana kapısında görevli muhafız subayı.' },
    tallanvor: { name: 'Tallanvor', aliases: ['Teğmen Tallanvor'], bio: 'Andor Kraliçesi’nin Muhafızları’nda görevli bir teğmen.' },
    mat: { aliases: ['Mat', 'Matrim', 'Matrim Cauthon', 'Mat Cauthon', 'Thom Grinwell'] },
  },
  locations: [
    ...['mat', 'morgase', 'gaebril', 'comar', 'tallanvor'].map(id => [id, 'caemlynPalace']),
    ['elber', 'caemlynPalaceGate'],
  ],
  mentions: ['elayne', 'else', 'sheriam', 'taringail'],
};
