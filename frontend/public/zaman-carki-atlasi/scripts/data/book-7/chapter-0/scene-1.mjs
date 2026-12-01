export default {
  title: 'Şimşekler',
  place: 'amyrlinStudy',
  summary: 'Beyaz Kule’de Elaida ile Alviarin yeni haberleri değerlendirir. Önsöz, Dumai Kuyuları’na ve Amador’a da uğrar.',
  facts: {
    toveine: {
      name: 'Toveine Gazal', aliases: ['Toveine'],
      bio: 'Kırmızı Ajah’ın sürgünden dönen eski temsilcisi. Elaida, Siyah Kule’ye gönderilecek heyetin komutasını ona verir.',
    },
    tsutama: {
      name: 'Tsutama',
      bio: 'Yaklaşık on beş yıl önce temsilcilikten ayrılmaya zorlanmış ve sürgün edilmiş bir Kırmızı Ajah Aes Sedaisi.',
    },
    'jarna-malari': {
      name: 'Jarna Malari', aliases: ['Jarna'], kind: 'history',
      bio: 'Gri Ajah mensubu olarak tanınan ve Alviarin’den önce Kara Ajah’a önderlik etmiş bir Aes Sedai.',
    },
    'tamra-ospenya': {
      name: 'Tamra Ospenya', aliases: ['Tamra'], kind: 'history',
      bio: 'Kara Ajah’ın sorgulayıp öldürdüğü eski bir Amyrlin.',
    },
    rhiale: { name: 'Rhiale', bio: 'Sevanna’nın çevresindeki Shaido Bilgelerinden biri. Tek Güç’ü yönlendirebilir.' },
    someryn: { name: 'Someryn', bio: 'Sevanna’nın çevresindeki Shaido Bilgelerinden biri.' },
    alviarin: {
      bio: 'Beyaz Ajah mensubu olarak tanınan Elaida’nın Vakayiname Muhafızı. Kara Ajah’ın başındadır.',
    },
    'pedron-niall': {
      bio: 'Beyazpelerinlerin Lord Kumandanı ve Beş Büyük Komutan’dan biri. Amador’da Abdel Omerna tarafından öldürülür.',
    },
    'abdel-omerna': {
      bio: 'Işığın Çocukları’nın görünürdeki istihbarat şefi. Pedron Niall’ı öldürmesinin ardından Eamon Valda tarafından öldürülür.',
    },
  },
  locations: [
    ...['elaida', 'alviarin'].map(id => [id, 'amyrlinStudy']),
    ...['sevanna', 'therava', 'rhiale', 'someryn'].map(id => [id, 'dumaiWellsBattlefield']),
    ...['sevanna', 'therava', 'rhiale', 'someryn'].map(id => [id, 'shaidoAfterDumai']),
    ['alviarin', 'towerAlviarinRooms'],
    ['mesaana', 'towerAlviarinRooms'],
    ['danelle', 'tarValon'],
    ...['morgase', 'pedron-niall', 'abdel-omerna', 'eamon-valda', 'asunawa', 'balwer'].map(id => [id, 'fortressOfLightNiallOffice']),
    ['morgase', 'fortressOfLight'],
    ['gawyn', 'dumaiWellsYounglingsCamp', 'approximate'],
  ],
  mentions: ['egwene', 'gareth-bryne', 'desaine', 'rand', 'galina', 'elayne', 'aviendha', 'nynaeve', 'birgitte',
    'teslyn', 'joline', 'tarna-feir', 'darlin', 'sierin-vayu', 'tenobia', 'mattin-stepaneos', 'caraline-damodred'],
};
