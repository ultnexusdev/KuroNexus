export default {
  title: 'Daes Dae’mar',
  place: 'dragonwallInnStreet',
  summary: 'Rand, Cairhien’de iki önemli davet alır. Hanına dönerken yangını görür ve Loial’la birlikte Hurin’i arar.',
  facts: {
    barthanes: { name: 'Lord Barthanes', aliases: ['Barthanes'], bio: 'Damodred Hanesi’nin önde gelen Cairhienli soylusu ve Kral Galldrian’ın rakibi.' }
  },
  locations: [
    ...['rand', 'loial', 'hurin', 'perrin', 'mat', 'ingtar', 'cuale'].map(id => [id, 'dragonwallInnStreet']),
    ['aldrin-caldevwin', 'cairhienGate'],
  ],
  mentions: ['barthanes', 'galldrian', 'selene', 'peddler', 'owyn'],
};
