const huntingParty = ['perrin', 'mat', 'ingtar', 'verin', 'uno', 'ragan', 'masema'];

export default {
  title: 'Desen’de Yeni Bir İplik',
  place: 'cairhienDaggerTrail',
  summary: 'Ingtar’ın grubu dağlardan geçerken Urien’le karşılaşır. Verin onun anlattığı Aiel kehanetini dinler.',
  facts: {
    urien: { name: 'Urien', bio: 'Reyn Aiel’inden, Kırmızı Kalkanlar topluluğuna bağlı bir savaşçı.' },
  },
  locations: [
    ...huntingParty.map(id => [id, 'cairhienDaggerTrail', 'approximate']),
    ['urien', 'cairhienDaggerTrail', 'approximate', 'Urien bu bölgede grupla konuşup ayrılıyor.'],
  ],
  mentions: ['peddler', 'rand'],
};
