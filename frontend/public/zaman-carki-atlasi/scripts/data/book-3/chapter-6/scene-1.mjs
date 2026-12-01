export default {
  title: 'Av Başlıyor',
  place: 'mistMountainsCamp',
  summary: 'Rand’ın yokluğu anlaşılır. Kampta kalanlar farklı yollar için hazırlık yapar.',
  facts: {
    sammael: { name: 'Sammael', kind: 'lore', bio: 'Efsaneler Çağı’nda Gölge’ye katılan on üç Terkedilmiş’ten biri.' },
    asmodean: { name: 'Asmodean', kind: 'lore', bio: 'Efsaneler Çağı’nda Gölge’ye katılan on üç Terkedilmiş’ten biri.' },
    'be-lal': { name: 'Be’lal', kind: 'lore', bio: 'Efsaneler Çağı’nda Gölge’ye katılan on üç Terkedilmiş’ten biri.' },
    rahvin: { name: 'Rahvin', kind: 'lore', bio: 'Efsaneler Çağı’nda Gölge’ye katılan on üç Terkedilmiş’ten biri.' },
  },
  locations: [
    ...['perrin', 'moiraine', 'lan', 'loial', 'min', 'uno', 'masema'].map(id => [id, 'mistMountainsCamp', 'approximate']),
    ['rand', 'mistMountainsDeparture', 'reported', 'Uno, Rand’ın izini vadideki yeni çıkışa kadar sürdüğünü söylüyor.', { retainReport: true }],
  ],
  mentions: ['lanfear', 'ishamael', 'baalzamon', 'nynaeve', 'egwene', 'siuan', 'sammael', 'asmodean', 'be-lal', 'rahvin'],
};
