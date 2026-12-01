export default {
  title: 'Makul Düşünceler',
  place: 'stoneRandRoom',
  summary: 'Rand, Tear’ın Yüksek Lordlarıyla görüşür. Mat ve Egwene koridorda konuşur.',
  facts: {
    sunamon: { name: 'Yüksek Lord Sunamon', aliases: ['Sunamon'], bio: 'Rand’ın Tear’ın yönetimi hakkında görüştüğü Yüksek Lordlardan biri.' },
    meilan: { name: 'Yüksek Lord Meilan', aliases: ['Meilan'], bio: 'Rand’ın Tear’ın yönetimi hakkında görüştüğü Yüksek Lordlardan biri.' },
  },
  locations: [
    ...['rand', 'gaul', 'sunamon', 'meilan', 'carleon', 'tedosian'].map(id => [id, 'stoneRandRoom']),
    ...['elayne', 'egwene', 'mat'].map(id => [id, 'stoneCorridor']),
  ],
  mentions: ['berelain', 'min', 'gareth-bryne', 'joiya-byir', 'amico-nagoyin', 'thom', 'moiraine'],
};
