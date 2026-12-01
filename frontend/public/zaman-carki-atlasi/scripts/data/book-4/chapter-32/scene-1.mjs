const visitors = ['perrin', 'faile', 'verin', 'tomas', 'tam', 'abell', 'jac-al-seen', 'laila-dearn', 'flann-lewin'];

export default {
  title: 'Sorulacak Sorular',
  place: 'jacFarm',
  summary: 'Perrin ve beraberindekiler Kuzey Yolu üzerinden Jac al’Seen’in çiftliğine ulaşır.',
  facts: {
    'jac-al-seen': { name: 'Jac al’Seen', aliases: ['Jac'], bio: 'İki Nehirli çiftçi, al’Seen ailesinin reisi ve saldırılar sırasında komşu ailelerin ev sahibi.' },
    'laila-dearn': { name: 'Laila Dearn', aliases: ['Laila', 'Laila Lewin'], bio: 'İki Nehirli, Perrin’in eskiden evlenmeyi düşündüğü genç kadın ve Natley Lewin’in eşi.' },
    'flann-lewin': { name: 'Flann Lewin', aliases: ['Flann'], bio: 'İki Nehirli çiftçi. Ailesiyle birlikte Jac al’Seen’in çiftliğinde barınır.' },
  },
  locations: [
    ...['alanna', 'loial'].map(id => [id, 'westwoodSickhouse', 'approximate']),
    ...visitors.map(id => [id, 'jacFarm', 'approximate']),
    ...['gaul', 'bain', 'chiad'].map(id => [id, 'jacFarmOutskirts', 'approximate']),
  ],
  mentions: ['elyas', 'rand', 'peddler', 'mat', 'lord-luc'],
};
