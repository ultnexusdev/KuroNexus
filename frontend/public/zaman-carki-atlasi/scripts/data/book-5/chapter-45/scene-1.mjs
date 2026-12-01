export default {
  title: 'Fırtınadan Sonra',
  place: 'cairhienEastCamp',
  summary: 'Savaşın ardından Mat ordugâhtadır. Rand kendi çadırında uyanır ve gelen heyetleri öğrenir.',
  facts: {
    dobraine: { name: 'Lord Dobraine', aliases: ['Dobraine'], bio: 'Cairhien’in önde gelen soylularından biri.' },
    colavaere: { name: 'Leydi Colavaere', aliases: ['Colavaere'], bio: 'Cairhien’in nüfuzlu soylularından biri ve Güneş Tahtı görüşmelerinde öne çıkan bir isim.' },
    maringil: { name: 'Lord Maringil', aliases: ['Maringil'], bio: 'Cairhien’in önde gelen soylularından biri.' },
    couladin: { bio: 'Muradin’in kardeşi ve Shaido kuvvetlerinin önderi. Cairhien çarpışmasında Mat Cauthon tarafından öldürüldü.' },
    sammael: {
      aliases: ['Tel Janin', 'Tel Janin Aellinsar'],
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Rand, eski adının Tel Janin Aellinsar olduğunu hatırlar. Moiraine’e göre Illian’ı yönetmektedir.',
    },
    asmodean: {
      aliases: ['Jasin Natael', 'Natael', 'Joar Addam Nessosin'],
      bio: 'Efsaneler Çağı’nda Joar Addam Nessosin adıyla bilinen âşık ve Terkedilmiş. Jasin Natael adıyla dolaşır ve Rand’a saidin’i kullanmayı öğretir.',
    },
  },
  locations: [
    ...['mat', 'daerid', 'estean', 'melindhra', 'nalesean', 'talmanes', 'moiraine', 'lan']
      .map(id => [id, 'cairhienEastCamp', 'approximate']),
    ['kin-tovere', 'cairhienEastTowerRuins', 'approximate'],
    ...['rand', 'aviendha', 'asmodean'].map(id => [id, 'cairhienEastRandTent', 'approximate']),
    ...['dobraine', 'colavaere', 'maringil', 'meilan', 'torean'].map(id => [
      id, 'cairhienEastCamp', 'reported', 'Rand’ı görmek için savaş sonrası ordugâha geldikleri aktarılır.',
    ]),
    ...['egwene', 'sorilea', 'bair'].map(id => [
      id, 'cairhienEastCamp', 'reported', 'Aviendha, Bilgelerin görüşmelerinde olduklarını söyler.',
    ]),
  ],
  mentions: ['couladin', 'sammael', 'weiramon', 'amys', 'melaine', 'sulin'],
};
