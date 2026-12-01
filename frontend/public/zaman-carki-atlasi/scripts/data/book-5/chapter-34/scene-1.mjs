export default {
  title: 'Gümüş Bir Ok',
  place: 'samaraSouthCamp',
  summary: 'Kumpanyadaki fiziksel sahnenin ardından Düş Dünyası’na geçilir. Amador’da ayrı bir fiziksel sahne görülür.',
  facts: {
    liandrin: {
      bio: 'Beyaz Kule’de Kırmızı Ajah mensubu olarak tanınan bir Kara Ajah Aes Sedaisi. Moghedien’in bağladığı kalkan yüzünden Tek Güç’e ulaşamaz.',
    },
  },
  locations: [
    ...['nynaeve', 'elayne', 'thom', 'juilin-sandar', 'valan-luca'].map(id => [id, 'samaraSouthCamp', 'approximate']),
    ...['liandrin', 'temaile-kinderode', 'chesmal-emry', 'moghedien'].map(id => [id, 'amadorAreneHouse']),
  ],
  mentions: [
    'egwene', 'bair', 'birgitte', 'gaidal', 'graendal', 'sammael', 'rahvin',
    'lanfear', 'rand', 'semirhage', 'amellia-arene',
  ],
};
