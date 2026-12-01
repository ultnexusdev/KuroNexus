export default {
  title: 'Seçenekler',
  place: 'stagLion',
  summary: 'Yolculuğun sonunda Baerlon’a varan grup Geyik ve Aslan Hanı’na gidiyor.',
  facts: {
    moiraine: {
      aliases: ['Moiraine', 'Moiraine Sedai', 'Leydi Moiraine', 'Aes Sedai', 'Alys'],
      bio: 'Tek Güç’ü kullanabilen bir Aes Sedai. Lan onun Muhafızıdır. Baerlon’da Alys adını kullanır.',
    },
    lan: {
      aliases: ['Lan', 'Andra'],
      bio: 'Moiraine’in Muhafızı ve deneyimli bir savaşçı. Baerlon’da Andra adını kullanır.',
    },
    avin: {
      name: 'Avin',
      aliases: ['Baerlon kapı nöbetçisi'],
      bio: 'Baerlon’un güney kapısında görevli nöbetçi.',
    },
    mutch: {
      name: 'Mutch',
      aliases: ['Geyik ve Aslan’ın seyisi'],
      bio: 'Baerlon’daki Geyik ve Aslan Hanı’nın ahır görevlisi.',
    },
    fitch: {
      name: 'Fitch Usta',
      aliases: ['Fitch', 'Master Fitch', 'Geyik ve Aslan’ın hancısı'],
      bio: 'Baerlon’daki Geyik ve Aslan Hanı’nın sahibi.',
    },
    'kari-thane': {
      name: 'Kari Thane',
      bio: 'İki Nehir’de yaşayan, Thane ailesine mensup bir köylü.',
    },
    'lara-ayellan': {
      name: 'Lara Ayellan',
      bio: 'İki Nehir’de yaşayan, Ayellan ailesine mensup bir köylü.',
    }
  },
  locations: [
    ['rand', 'stagLion'],
    ['mat', 'stagLion'],
    ['perrin', 'stagLion'],
    ['egwene', 'stagLion'],
    ['moiraine', 'stagLion'],
    ['lan', 'stagLion'],
    ['thom', 'stagLion'],
    ['avin', 'baerlonEntry'],
    ['mutch', 'stagLionStables'],
    ['fitch', 'stagLionYard'],
  ],
  mentions: ['kari-thane', 'lara-ayellan', 'tam', 'anla', 'mara'],
};
