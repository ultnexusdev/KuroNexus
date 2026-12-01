export default {
  title: 'Kılıç Ustası',
  place: 'falmeTurakHouse',
  summary: 'Ingtar ve beraberindeki dört kişi Falme’ye girer. Nynaeve, Elayne ve Min şehirde ayrı bir yoldadır.',
  facts: {
    seta: { name: 'Seta', bio: 'Falme’de görevli Seanchanlı bir sul’dam. A’dam onun üzerinde de çalışır.' },
    'marith-riven': { name: 'Marith', bio: 'Elayne’in Beyaz Kule’den tanıdığı bir kadın.' },
    turak: { bio: 'Yüce Lord unvanını taşıyan kılıç ustası ve Falme’deki Seanchan öncü kuvvetlerinin önderi.' },
    huon: { aliases: ['Huan'] },
  },
  locations: [
    ...['nynaeve', 'elayne', 'min', 'seta'].map(id => [id, 'falmeStreet']),
    ...['bayle-domon', 'yarin-maeldan'].map(id => [id, 'falmeHarbor']),
    ...['rand', 'mat', 'perrin', 'hurin', 'ingtar'].map(id => [id, 'falmeStreet']),
    ['turak', 'falmeTurakHouse'],
    ['egwene', 'falmeDamaneQuarters'],
  ],
  mentions: ['marith-riven', 'peddler', 'huon', 'verin'],
};
