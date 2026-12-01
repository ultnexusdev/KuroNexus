const retainedArrival = { retainReport: true };

export default {
  title: 'Çağrılan',
  place: 'falDaraAudience',
  summary: 'Moiraine, Fal Dara’da heyetin getirdiği haberleri dinliyor. Ardından Amyrlin tarafından kabul ediliyor.',
  facts: {
    moiraine: { bio: 'Mavi Ajah mensubu bir Aes Sedai. Cairhien’in Güneş Sarayı’nda büyümüştür. Lan Mandragoran onun Muhafızıdır.' },
    siuan: { name: 'Siuan Sanche', aliases: ['Siuan', 'Amyrlin', 'Amyrlin Makamı', 'Tar Valon’un Alevi'], bio: 'Tear’ın Maule semtinde balıkçı bir ailede doğan Amyrlin. Aes Sedai’nin lideri ve Moiraine’in Kule yıllarından arkadaşı.' },
    leane: { name: 'Leane', aliases: ['Vakayiname Muhafızı'], bio: 'Amyrlin’in yanında görev yapan Aes Sedai ve Vakayiname Muhafızı.' },
    anaiya: { name: 'Anaiya', bio: 'Mavi Ajah mensubu Aes Sedai ve Moiraine’in arkadaşı.' },
    liandrin: { name: 'Liandrin', bio: 'Kırmızı Ajah mensubu bir Aes Sedai.' },
    verin: { name: 'Verin Mathwin', aliases: ['Verin'], bio: 'Kahverengi Ajah mensubu bir Aes Sedai.' },
    serafelle: { name: 'Serafelle', bio: 'Kahverengi Ajah mensubu bir Aes Sedai.' },
    carlinya: { name: 'Carlinya', bio: 'Beyaz Ajah mensubu bir Aes Sedai.' },
    alanna: { name: 'Alanna Mosvani', aliases: ['Alanna'], bio: 'Yeşil Ajah mensubu bir Aes Sedai.' },
    maigan: { name: 'Maigan', bio: 'Beyaz Kule’de Mavi Ajah’ı temsil eden Aes Sedai’lerden biri.' },
    logain: { bio: 'Kendisini Ghealdan’da Ejder ilan eden Sahte Ejder. Artık Tek Güç’le bağı kesilmiştir.' },
    coramoor: { name: 'Coramoor', kind: 'lore'},
  },
  locations: [
    ['moiraine', 'falDaraAudience'], ['siuan', 'falDaraAudience'], ['leane', 'falDaraAudience'],
    ['verin', 'falDaraAudience'], ['serafelle', 'falDaraAudience'], ['alanna', 'falDaraAudience'], ['carlinya', 'falDaraAudience'],
    ['liandrin', 'falDara'], ['anaiya', 'falDara'], ['amalisa', 'falDara'],
    ['egwene', 'falDaraWomen'], ['rand', 'falDaraWomen'],
    ['logain', 'tarValon', 'reported', 'Moiraine, Logain’in Tar Valon’da olduğunu belirtiyor.', retainedArrival],
    ['elayne', 'tarValon', 'reported', 'Fal Dara’daki Aes Sedai konuşmasında Tar Valon’a ulaştığı bildiriliyor.', retainedArrival],
    ['gawyn', 'tarValon', 'reported', 'Fal Dara’daki Aes Sedai konuşmasında Tar Valon’a ulaştığı bildiriliyor.', retainedArrival]
  ],
  mentions: ['logain', 'elayne', 'gawyn', 'maigan', 'easar', 'morgase', 'gareth-bryne', 'coramoor'],
};
