export default {
  title: 'Yenidendoğan Ejder',
  place: 'falDaraAudience',
  summary: 'Rand, Fal Dara’da Amyrlin’le görüşüyor. Tam’ın geçmişine dair yeni bilgiler duyuyor ve hangi grupla yola çıkacağını seçiyor.',
  facts: {
    rand: { bio: 'Tam al’Thor’un büyüttüğü İki Nehirli genç. Siuan ve Moiraine onu Ejderdağı’nda doğan Yenidendoğan Ejder olarak tanır.' },
    tam: { bio: 'İki Nehirli çiftçi ve Rand’ı büyüten baba. Gençliğinde Illian’da askerlik yapmış eski bir kılıç ustası.' },
    kajin: { name: 'Kajin', bio: 'Fal Dara kalesinde görevli Shienarlı asker.' },
    nisura: { name: 'Nisura', bio: 'Fal Dara’da Leydi Amalisa’nın maiyetinde bulunan bir görevli.' },
    tomas: { name: 'Tomas', bio: 'Verin Mathwin’in Muhafızı.' },
    alric: { name: 'Alric', bio: 'Amyrlin Siuan Sanche’nin Muhafızı.' },
    'gitara-moroso': { name: 'Gitara Moroso', aliases: ['Gitara'], kind: 'history', bio: 'Moiraine’in gençliğinde Vakayiname Muhafızı olan, Kehanet yeteneğine sahip bir Aes Sedai.' },
  },
  locations: [
    ['rand', 'falDaraAudience'], ['siuan', 'falDaraAudience'], ['moiraine', 'falDaraAudience'],
    ['verin', 'falDaraAudience'], ['lan', 'falDaraAudience'], ['leane', 'falDaraAudience'],
    ['kajin', 'falDara'], ['ingtar', 'falDara'], ['nisura', 'falDaraWomen'],
  ],
  mentions: ['tam', 'kari', 'agelmar', 'tomas', 'alric', 'gitara-moroso', 'mat', 'perrin', 'egwene', 'nynaeve', 'raolin', 'yurian', 'guaire', 'thom'],
};
