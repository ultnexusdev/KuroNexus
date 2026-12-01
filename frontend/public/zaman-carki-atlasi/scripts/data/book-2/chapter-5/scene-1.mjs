export default {
  title: 'Shienar’daki Gölge',
  place: 'falDaraAudience',
  summary: 'Moiraine ile Siuan Fal Dara’da planlarını konuşuyor. Batıda Geofram Bornhald ve birliği Alcruna’ya ulaşıyor.',
  facts: {
    'saldaea-false-dragon': { name: 'Mazrim Taim', aliases: ['Taim', 'Saldaea’daki Sahte Ejder'], bio: 'Saldaea’da kendisini Ejder ilan eden, Tek Güç kullanabilen bir Sahte Ejder.' },
    tetsuan: { name: 'Tetsuan', kind: 'history', bio: 'Kırmızı Ajah’tan seçilmiş eski bir Amyrlin. Manetheren’e ihanetiyle anılır.' },
    bonwhin: { name: 'Bonwhin', kind: 'history', bio: 'Artur Şahinkanadı döneminde görev yapmış eski bir Amyrlin ve Kırmızı Ajah mensubu.' },
    'pedron-niall': { name: 'Pedron Niall', aliases: ['Niall'], bio: 'Işığın Çocukları olarak da bilinen Beyazpelerinlerin Lord Kumandanı.' },
    'eamon-valda': { name: 'Eamon Valda', aliases: ['Valda'], bio: 'Işığın Çocukları’na mensup bir Beyazpelerin subayı.' },
    'einor-saren': { name: 'Einor Saren', aliases: ['Saren'], bio: 'Beyazpelerinlerin Sorgucular kolunda Jaichim Carridin’in yardımcısı.' },
    'jaichim-carridin': { name: 'Jaichim Carridin', aliases: ['Carridin'], bio: 'Beyazpelerinlerin Sorgucular kolundaki kıdemli komutanlardan biri.' },
  },
  locations: [
    ['moiraine', 'falDaraAudience'], ['siuan', 'falDaraAudience'],
    ['geofram', 'alcruna', 'approximate'], ['jaret-byar', 'alcruna', 'approximate'], ['einor-saren', 'alcruna', 'approximate'],
    ['saldaea-false-dragon', 'saldaea', 'reported', 'Siuan, Aes Sedai’nin Taim’in peşinde olduğunu söylüyor.'],
  ],
  mentions: ['rand', 'mat', 'perrin', 'agelmar', 'leane', 'logain', 'elaida', 'eldrene', 'artur', 'tetsuan', 'bonwhin', 'pedron-niall', 'eamon-valda', 'dain-bornhald', 'jaichim-carridin'],
};
