export default {
  title: 'Sonsöz',
  place: 'shayolGhulPit',
  summary: 'Ebou Dar, Cairhien, Salidar ordusunun kampı ve Shayol Ghul’daki gelişmelerle kitap kapanır.',
  facts: {
    falion: {
      name: 'Falion',
      bio: 'Beyaz Kule’de acemiyken Ebou Dar’a kaçmış bir Aes Sedai. Moghedien’in emriyle kentte gizli bir angreal deposu aramaktadır.',
    },
    'herid-fel': {
      bio: 'Cairhien okulunun tarih ve felsefe bilgini. Rand’la Çark ve mühürler üzerine görüşür. Okuldaki çalışma odasında öldürülür.',
    },
    moghedien: {
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Tanchico’da Gyldin, Salidar’da Marigan adını kullanmıştır. Salidar’da onu tutsak eden a’dam artık takılı değildir.',
    },
    arangar: {
      bio: 'Gölge’ye yeni bir bedenle dönmüş, Salidar’da Delana’nın sekreteri Halima Saranov adını kullanan kişi. Saidin’i yönlendirebilir.',
    },
  },
  locations: [
    ['falion', 'ebouDar'],
    ...['herid-fel', 'idrien-tarsin'].map(id => [id, 'cairhienSchool']),
    ...['moghedien', 'arangar'].map(id => [id, 'altaraMoghedienTent', 'approximate']),
    ['egwene', 'altaraAesSedaiCamp', 'approximate'],
    ['moghedien', 'altaraMoghedienDeparture'],
    ['logain', 'altaraLogainMissing', 'reported', 'Aran’gar, Logain’in kamptan kaybolduğunu söyler.',
      { retainReport: true }],
    ...['demandred', 'shaidar-haran'].map(id => [id, 'shayolGhulPit']),
  ],
  mentions: ['nynaeve', 'elayne', 'mat', 'dark', 'artur'],
};
