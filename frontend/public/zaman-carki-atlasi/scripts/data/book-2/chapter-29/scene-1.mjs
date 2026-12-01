export default {
  title: 'Seanchanlar',
  place: 'falmeTurakHouse',
  summary: 'Almoth Ovası’nda Bornhald’a yeni bir emir gelir. Falme açıklarında durdurulan Bayle Domon, Seanchanların eline geçer.',
  facts: {
    muadh: { name: 'Muadh', bio: 'Geofram Bornhald’ın birliğindeki Beyazpelerin askerlerinden biri.' },
    earwin: { name: 'Earwin', bio: 'Işığın Çocukları’nın Sorgucular koluna mensup bir asker.' },
    wuan: { name: 'Wuan', bio: 'Işığın Çocukları’nın Sorgucular koluna mensup bir asker.' },
    jeral: { name: 'Jeral', bio: 'Beyazpelerinlerin Sorgucular kolundan emir taşıyan asker.' },
    egeanin: { name: 'Kaptan Egeanin', aliases: ['Egeanin'], bio: 'Seanchan donanmasında görevli bir gemi kaptanı.' },
    caban: { name: 'Caban', bio: 'Kaptan Egeanin’in emrindeki Seanchan askeri.' },
    turak: { name: 'Yüce Lord Turak', aliases: ['Turak'], bio: 'Yüce Lord unvanını taşıyan, Falme’deki Seanchan öncü kuvvetlerinin önderi.' }
  },
  locations: [
    ...['geofram', 'jaret-byar', 'muadh', 'jeral'].map(id => [id, 'almothRuinedVillage', 'approximate']),
    ...['bayle-domon', 'egeanin', 'turak'].map(id => [id, 'falmeTurakHouse']),
    ...['yarin-maeldan', 'caban'].map(id => [id, 'falmeHarbor']),
  ],
  mentions: ['artur', 'earwin', 'wuan', 'jaichim-carridin'],
};
