const chiefs = ['bruan', 'jheran', 'dhearic', 'han', 'erim'];
const escort = ['rand', 'sulin', 'liah', 'enaila', 'jalani', 'somara'];

export default {
  title: 'Mizah Anlayışı',
  place: 'maredoArmyCamp',
  summary: 'Rand Maredo’daki ordugâhı ziyaret eder ve gece Caemlyn sarayına döner.',
  facts: {
    weiramon: {
      name: 'Yüksek Lord Weiramon Saniago', aliases: ['Weiramon', 'Saniago'],
      bio: 'Tear’ın Yüksek Lordlarından biri ve Maredo Ovaları’nda toplanan ordunun Tearlı komutanı.',
    },
    'semaradrid-maravin': {
      name: 'Semaradrid Maravin', aliases: ['Semaradrid'],
      bio: 'Maredo Ovaları’ndaki orduda Cairhienli kuvvetlerin önde gelen soylularından biri.',
    },
  },
  locations: [
    ...[...escort, ...chiefs, 'weiramon', 'sunamon', 'torean', 'semaradrid-maravin']
      .map(id => [id, 'maredoArmyCamp', 'approximate']),
    ...escort.map(id => [id, 'caemlynPalace']),
    ['rand', 'caemlynRandRooms'],
    ['aviendha', 'caemlynRandRooms'],
  ],
  mentions: ['lews-therin', 'darlin', 'tedosian', 'estanda', 'sammael', 'mat', 'davram-bashere'],
};
