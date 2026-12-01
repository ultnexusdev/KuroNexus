export default {
  title: 'Sırlar',
  place: 'dragonmountApproach',
  summary: 'Tar Valon’a yaklaşan yolcular Ejderdağı çevresinde Beyazpelerinlerle karşılaşır.',
  facts: {
    'eamon-valda': { bio: 'Işığın Çocukları’na mensup bir Beyazpelerin komutanı.' },
  },
  locations: ['egwene', 'nynaeve', 'elayne', 'verin', 'mat', 'hurin', 'dain-bornhald'].map(id => [
    id, 'dragonmountApproach', 'approximate',
  ]),
  mentions: ['anaiya', 'galad', 'moiraine', 'lan', 'rand', 'perrin', 'sheriam', 'morgase', 'eamon-valda', 'geofram', 'jaret-byar'],
};
