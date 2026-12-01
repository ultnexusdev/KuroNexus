export default {
  title: 'İhtilaf',
  place: 'bunchOfGrapes',
  summary: 'Rand ile Loial, Thom’u Üzüm Salkımı’nda ziyaret eder. Sohbet eski yolculuklara, boruya ve kehanetlere uzanır.',
  facts: {
    dena: { name: 'Dena', bio: 'Thom’un hem öğrencisi hem hayat arkadaşı. Gezgin âşık olmak üzere eğitim alır.' },
    zera: { name: 'Zera', bio: 'Cairhien’in Jangai Kapısı dışındaki Üzüm Salkımı Hanı’nın sahibi.' },
    seaghan: { name: 'Seaghan', bio: 'Cairhien’de bir tiyatro yöneticisi.' },
    'ivon-cutler': { name: 'Ivon, bıçak ustası', aliases: ['Ivon'], bio: 'Cairhienli bıçak ustası.' },
    arilyn: { name: 'Leydi Arilyn', aliases: ['Arilyn'], bio: 'Cairhienli bir leydi.' },
    owyn: { bio: 'Thom Merrilin’in, Tek Güç kullanabilen merhum yeğeni. Kırmızı Ajah tarafından Tek Güç’le bağı kesilmiştir.' },
  },
  locations: [
    ...['rand', 'loial', 'thom', 'dena', 'zera'].map(id => [id, 'bunchOfGrapes']),
    ['hurin', 'dragonwallInn'],
  ],
  mentions: ['haman', 'basel-gill', 'seaghan', 'ivon-cutler', 'arilyn', 'rogosh', 'blaes', 'gaidal', 'owyn'],
};
