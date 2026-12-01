const huntingParty = ['rand', 'mat', 'perrin', 'loial', 'ingtar', 'uno', 'ragan', 'masema', 'hurin'];

export default {
  title: 'Av Başlıyor',
  place: 'hardanRoad',
  summary: 'Hurin’in izini takip eden grup Erinin’i geçiyor ve güneye doğru terk edilmiş köylerle karşılaşıyor.',
  facts: {},
  locations: [
    ...huntingParty.map(id => [id, 'hardanRoad', 'approximate']),
    ['changu', 'erininCrossing', 'approximate'], ['nidao', 'erininCrossing', 'approximate']
  ],
  mentions: ['moiraine', 'artur'],
};
