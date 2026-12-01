export default {
  title: 'Kılıçtan Taç',
  place: 'illianThroneRoom',
  summary: 'Rand, Cairhien’den ayrılıp Illian’a gider. Sammael’i Shadar Logoth’a kadar izledikten sonra Illian’a döner.',
  facts: {
    rand: {
      aliases: ['Rand', 'Rand al’Thor', 'Yenidendoğan Ejder', 'Yeniden Doğan Ejder', 'Dragon Reborn',
        'Gölgekatili', 'Gölge Katili', 'Shadowkiller', 'Şafakla Gelen', 'He Who Comes With the Dawn',
        'Car’a’carn', 'Coramoor', 'Tomas Trakand', 'Illian Kralı'],
      bio: 'Tam al’Thor’un büyüttüğü Yenidendoğan Ejder ve Illian’ın yeni kralı. Babası Janduin, annesi Shaiel adıyla da bilinen Tigraine’dir. Aieller onu Car’a’carn ve Şafakla Gelen, kurtlar Gölgekatili olarak tanır. Rand saidin’i yönlendirir ve Andor tahtını Elayne için elinde tutar.',
    },
    liah: {
      bio: 'Chareen Aiellerinin Cosaida mezrasından bir Mızrağın Kızı ve Rand’ın muhafızlarından biri. Shadar Logoth’ta hayatını kaybeder.',
    },
    sammael: {
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Eski adı Tel Janin Aellinsar’dır. Illian’ı yönetmiş, Shaidoların yanında Caddar adını kullanmıştır. Rand, Shadar Logoth’taki karşılaşmadan sonra onun öldüğü sonucuna varır.',
    },
    'gregorin-den-lushenos': {
      name: 'Gregorin den Lushenos',
      aliases: ['Gregorin', 'Lord Gregorin', 'Gregorin Panar den Lushenos'],
      bio: 'Illian’ın Dokuzlar Konseyi adına konuşan soylu.',
    },
  },
  locations: [
    ...['rand', 'min', 'cadsuane', 'corele-hovian', 'samitsu', 'amys', 'bera-harkin', 'kiruna-nachiman',
      'dashiva', 'damer-flinn', 'jahar-narishma', 'jonan-adley'].map(id => [id, 'cairhienRandQuarters']),
    ...['merana', 'rafela-cindal'].map(id => [
      id, 'cairhienWhiteSpray', 'reported', 'Beyaz Serpinti’de görüşmeleri sürdürdükleri bildirilir.',
    ]),
    ...['weiramon', 'eben-hopwil'].map(id => [
      id, 'illianHillforts', 'reported', 'Jonan Adley, ordunun Illian sınırındaki tepe kalelerine ulaştığını bildirir.', { retainReport: true },
    ]),
    ...['rand', 'dashiva', 'damer-flinn', 'jahar-narishma', 'jonan-adley', 'davram-bashere', 'deira', 'fedwin-morr']
      .map(id => [id, 'caemlynSaldaeanCamp', 'approximate']),
    ...['rand', 'dashiva', 'damer-flinn', 'jahar-narishma', 'jonan-adley', 'davram-bashere', 'fedwin-morr']
      .map(id => [id, 'illianTammazSquare']),
    ...['rand', 'liah', 'sammael', 'mashadar'].map(id => [id, 'shadarWaygateSquare']),
    ...['rand', 'davram-bashere', 'dashiva', 'damer-flinn', 'jahar-narishma', 'jonan-adley', 'fedwin-morr', 'gregorin-den-lushenos']
      .map(id => [id, 'illianThroneRoom']),
  ],
  mentions: ['perrin', 'mat', 'elayne', 'peddler', 'aviendha', 'alanna', 'saldaea-false-dragon',
    'lews-therin', 'mattin-stepaneos', 'brend'],
};
