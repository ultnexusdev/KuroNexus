export default {
  title: 'Kışgecesi',
  place: 'alThorFarm',
  summary: 'Rand ve Tam’ın çiftliği saldırıya uğruyor. Rand, yaralı Tam’ı çiftlik yakınındaki ormanda buluyor.',
  facts: {
    narg: {
      name: 'Narg',
      aliases: ['Konuşan Trolloc'],
      bio: 'İnsanların dilini konuşabilen bir Trolloc.',
    },
    oren: {
      name: 'Oren Dautry',
      aliases: ['Oren'],
      bio: 'Tam ile Rand’ın çiftliğine komşu olan İki Nehirli çiftçi.',
    }
  },
  locations: [
    ['rand', 'westwood', 'approximate', 'Çiftlikten aldığı malzemeyle Tam’ın yanına dönüyor.'],
    ['tam', 'westwood', 'approximate', 'Çiftliğin yakınındaki ormanda yaralı halde.'],
    ['narg', 'alThorFarm', 'approximate', 'Son görüldüğü yer çiftlik evi. Harita çiftliğin tam yerini göstermiyor.'],
  ],
  mentions: ['oren', 'nynaeve', 'lan', 'jain'],
};
