export default {
  title: 'Kararlar',
  place: 'stoneRandRoom',
  summary: 'Tear’da birkaç gün geçer. Rand, kaledeki odasında beklenmedik bir ziyaretçiyle karşılaşır.',
  redirects: { selene: 'lanfear' },
  facts: {
    lanfear: {
      kind: 'person',
      aliases: ['Selene', 'Gecenin Kızı', 'Daughter of the Night'],
      bio: 'Efsaneler Çağı’nda Lews Therin’le ilişkisi olan Terkedilmişlerden biri. Rand’a daha önce Selene adıyla yaklaşmıştır. Lanfear, Kadim Lisan’da Gecenin Kızı demektir.',
    },
    moghedien: { name: 'Moghedien', kind: 'lore', bio: 'Efsaneler Çağı’nda Gölge’ye katılan on üç Terkedilmiş’ten biri.' },
  },
  locations: [
    ['mat', 'tearTaverns', 'approximate'],
    ['perrin', 'tearStreet', 'approximate', 'Şehirdeki meyhanelerde görülür.'],
    ...['egwene', 'nynaeve', 'amico-nagoyin', 'joiya-byir'].map(id => [id, 'stoneInterrogationRoom']),
    ['lan', 'stoneOfTear'],
    ['aviendha', 'stoneOfTear'],
    ['berelain', 'stoneBerelainRoom'],
    ...['elayne', 'sunamon', 'meilan', 'rand', 'lanfear'].map(id => [id, 'stoneRandRoom']),
  ],
  mentions: ['moiraine', 'faile', 'thom', 'torean', 'lews-therin', 'sammael', 'rahvin', 'moghedien', 'asmodean', 'dark', 'creator'],
};
