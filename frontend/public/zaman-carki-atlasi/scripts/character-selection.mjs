// These records add background detail without warranting a separate atlas card.
export const excludedCharacterIds = new Set([
  // Prophecy titles whose connection to a character has yet to be established.
  'coramoor', 'dawn-prophecy', 'reborn',

  // Brief references to villagers and travelers.
  'ackley-farren', 'adan', 'aldonel', 'alpert-mull', 'alwyn-al-van', 'aydaer', 'ayellin',
  'bandry', 'berin', 'bili', 'calder', 'dag', 'darl', 'eazil-forney', 'ewal', 'eward',
  'eward-congar', 'hari', 'hyam-kinch', 'kari-thane', 'lara-ayellan', 'lem', 'marisa-ayellin',
  'old-bain', 'oren', 'padwhin', 'paet', 'whatley-eldin', 'wil', 'wit',

  // Inn staff, attendants, guards and crew with incidental appearances.
  'aedwin-cole', 'ara', 'arin', 'asan-sandair', 'ashin', 'avin', 'bartim', 'bili-illian',
  'caban', 'carn', 'catrine', 'changu', 'ciel', 'cinda', 'coline', 'dar', 'earwin',
  'elansu', 'elber', 'ella', 'gilda', 'harod', 'hu', 'jak', 'jeral', 'jeral-florry',
  'kajin', 'lidan', 'mada', 'mari', 'muadh', 'mutch', 'nico', 'nidao', 'nisura', 'patrim',
  'ramey', 'ronan', 'saal', 'sanor', 'sara', 'strom', 'tad', 'tema', 'timora', 'vasa', 'wuan',

  // Other background figures and art or history references without a role in the atlas.
  'adine', 'aleria-elffin', 'anla', 'arad', 'aried', 'aynora', 'banas', 'barin-madwen',
  'blaes', 'boanne', 'buad', 'caar', 'caredwain', 'coke', 'coiam', 'coram', 'corin-ayellin',
  'darith', 'darling-sara', 'dalar', 'davian', 'derne', 'dhael', 'elsbet', 'gyldan',
  'hamada', 'heran-adan', 'ivon-cutler', 'jaem', 'jaim', 'jaim-dawtry', 'jalanda',
  'jon-jarra', 'jorath', 'juendan', 'kadar', 'karil', 'lacel', 'laud', 'leich', 'lenn',
  'leuese-mulan', 'lian', 'luaine', 'madel', 'maglin-madwen', 'mara', 'materese', 'mikel',
  'moilin', 'mosk', 'mother-brune', 'nela-alcaar', 'orander', 'otarin', 'paedrig', 'raab',
  'rhea', 'rhea-song', 'rilith', 'roon', 'rulan-allwine', 'salya', 'santhra', 'sarien',
  'seaghan', 'susa', 'tarwin', 'thorin', 'willim',

  // Incidental encounters, local roles and mentions that do not need their own cards.
  'alaine-chuliandred', 'belevaere-osiellin', 'cavan-lopar', 'elam', 'elbar',
  'flann-lewin', 'huan-siuan', 'huon', 'inlow', 'irella', 'jalindin', 'juin',
  'jurah-haret', 'morsa', 'mother-grubb', 'pedra', 'rhian', 'rosel', 'rowan',
  'samel', 'tiedra', 'trayal', 'urien', 'wil-alseen', 'zera',

  // Local encounters, households, crew and traveling performers.
  'agni-neres', 'amellia-arene', 'avi-shendar', 'canin', 'chin-ellisor', 'clarine', 'cuale',
  'dav', 'dermid-ajala', 'duranda-tharne', 'ewin', 'fitch', 'gainor-furlan', 'hightower',
  'jaim-adarra', 'jon', 'jorin-arene', 'latelle', 'master-grinwell', 'mavra',
  'mistress-grinwell', 'nieda-sidoro', 'petra', 'raimun-holdwin', 'rendra', 'saml-hake',
  'tammuz', 'yarin-maeldan',

  // Incidental combatants, officials and supporting cast.
  'adden', 'adelin', 'aemlyn', 'aldrin-caldevwin', 'barim-halle', 'berenicia-morsad',
  'bili-al-dai', 'brendas', 'coulin', 'dapple', 'einor-saren', 'elricain-tavolin', 'emerys',
  'gann', 'huan-mallia', 'jaem-warder', 'joni-shagrin', 'kenley-ahan', 'marris', 'masuto',
  'melanril', 'meresin', 'mulaen', 'orban', 'ragan', 'sahra-covenry', 'simion', 'somara',
  'sora-grady', 'valinde-nathenos', 'wil-al-seen',

  // Historical references, trial figures and minor political or family roles.
  'abelle-pendar', 'aeldene', 'anaiyella', 'andric', 'arent', 'arilyn', 'asra', 'bruan',
  'carleon', 'dhearic', 'erim', 'estanda', 'halan', 'han', 'indirian', 'iva', 'jac-al-seen',
  'jearom', 'jeordam', 'jheran', 'jolien', 'kwamesa', 'maighdin-trakand', 'malena-aylar',
  'marith-riven', 'modrellein', 'narenwin-barda', 'niella', 'raolin', 'rhodric', 'rogosh',
  'samalin', 'serafelle', 'sulwin', 'tedosian', 'torean', 'torwyn-barshaw', 'trial-elnore',
  'trial-joiya', 'trial-maric', 'yurian',
]);
