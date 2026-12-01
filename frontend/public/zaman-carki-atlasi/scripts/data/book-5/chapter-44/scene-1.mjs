export default {
  title: 'Küçük Üzüntü',
  place: 'cairhienEastHealingCamp',
  summary: 'Kule yıkılır. Rand yaralıların toplandığı kampa dönerken Mat çevredeki birliklerle kalır.',
  facts: {
    nalesean: { name: 'Nalesean', bio: 'Melanril’in ölümünden sonra Tearlı süvarilere komuta eden soylu.' },
    melanril: { bio: 'Tear’ın Asegora Hanesi’nden bir soylu ve birlik komutanı. Cairhien çarpışmasında öldü.' },
    jolien: { bio: 'Nakai Aiellerinin Tuzla boyundan bir Mızrağın Kızı. Cairhien yakınındaki gözlem kulesine yapılan saldırıda öldü.' },
    sammael: {
      aliases: ['Tel Janin'],
      bio: 'Efsaneler Çağı’nda Gölge’ye katılan Terkedilmişlerden biri. Rand, eski adının Tel Janin olduğunu hatırlar. Moiraine’e göre Illian’ı yönetmektedir.',
    },
  },
  locations: [
    ['jolien', 'cairhienEastTower', 'approximate'],
    ...['mat', 'estean', 'nalesean', 'talmanes', 'daerid'].map(id => [id, 'cairhienMatLines', 'approximate']),
    ['couladin', 'cairhienMatLines', 'reported', 'Mat’e, yaklaşan Aiel birliğinin başında Couladin’in olduğu bildirilir.'],
    ...['rand', 'egwene', 'aviendha', 'moiraine', 'lan', 'asmodean', 'sulin', 'enaila', 'adelin', 'sorilea']
      .map(id => [id, 'cairhienEastHealingCamp', 'approximate']),
  ],
  mentions: ['sammael', 'weiramon', 'han', 'dhearic', 'erim', 'ilyena', 'melanril'],
};
