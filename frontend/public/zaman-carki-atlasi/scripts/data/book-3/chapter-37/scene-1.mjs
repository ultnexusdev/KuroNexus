export default {
  title: 'Cairhien’de Yangınlar',
  place: 'jureneEastBank',
  summary: 'Mavi Turna Erinin’de karaya oturur. Üç yolcu Cairhien kıyısına çıkar.',
  facts: {
    'chin-ellisor': { name: 'Chin Ellisor', aliases: ['Ellisor', 'Kaptan Ellisor'], bio: 'Tar Valonlu bir nehir kaptanı. Mavi Turna’yı yönetir.' },
    bennae: { name: 'Bennae Sedai', aliases: ['Bennae'], bio: 'Beyaz Kule’de ders veren bir Aes Sedai.' },
  },
  locations: [
    ['chin-ellisor', 'blueCrane', 'approximate', 'Mavi Turna, Jurene’nin kuzeyinde bir sığlığa oturur.'],
    ...['egwene', 'elayne', 'nynaeve'].map(id => [id, 'jureneEastBank', 'approximate']),
  ],
  mentions: ['bennae', 'rand', 'perrin', 'min', 'mat'],
};
