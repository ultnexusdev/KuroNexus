const huntingParty = ['rand', 'mat', 'perrin', 'loial', 'ingtar', 'uno', 'ragan', 'masema', 'hurin'];

export default {
  title: 'Vedalar',
  place: 'falDaraSouth',
  summary: 'Ingtar’ın grubu Fal Dara’dan ayrılıyor. Uzakta, Illian’da Bayle Domon kendisine getirilen bir teklifi değerlendiriyor.',
  facts: {
    ingtar: { bio: 'Fal Dara’nın Shienarlı subaylarından. Valere Borusu’nu arayan birliğin komutanı.' },
    hurin: { name: 'Hurin', aliases: ['İz sürücü Hurin'], bio: 'Şiddetin izini kokusundan takip edebilen Shienarlı iz sürücü.' },
    'nieda-sidoro': { name: 'Nieda Sidoro', aliases: ['Nieda'], bio: 'Illian’ın liman mahallesindeki hanın işletmecisi. Bili onun yeğenidir.' },
    'bili-illian': { name: 'Bili', bio: 'Illian’da Nieda’nın yeğeni ve hanın düzeninden sorumlu görevli.' },
    'yarin-maeldan': { name: 'Yarin Maeldan', aliases: ['Yarin'], bio: 'Kaptan Bayle Domon’un gemisi Spray’in tayfasından.' },
    carn: { name: 'Carn', bio: 'Kaptan Bayle Domon’un gemisi Spray’in tayfasından.' },
    galldrian: { name: 'Kral Galldrian', aliases: ['Galldrian'], bio: 'Cairhien kralı.' }
  },
  locations: [
    ...huntingParty.map(id => [id, 'falDaraSouth', 'approximate']),
    ['siuan', 'falDaraCourtyard'], ['leane', 'falDaraCourtyard'], ['agelmar', 'falDaraCourtyard'], ['lan', 'falDaraCourtyard'],
    ['bayle-domon', 'illianPort', 'approximate'], ['yarin-maeldan', 'illianPort', 'approximate'],
    ['nieda-sidoro', 'illianInn'], ['bili-illian', 'illianInn']
  ],
  mentions: ['easar', 'moiraine', 'galldrian', 'changu', 'nidao', 'carn'],
};
