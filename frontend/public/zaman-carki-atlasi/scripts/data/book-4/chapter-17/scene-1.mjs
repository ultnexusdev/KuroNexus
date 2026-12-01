export default {
  title: 'Aldatmacalar',
  place: 'amyrlinStudy',
  summary: 'Tear Taşı’nda Moiraine ile Thom konuşur. Tar Valon’da Min, Amyrlin’le görüşür ve Kule’ye gelen haberleri dinler.',
  facts: {
    moiraine: {
      name: 'Moiraine Damodred',
      aliases: ['Moiraine', 'Moiraine Sedai', 'Leydi Moiraine', 'Aes Sedai', 'Mari', 'Mari Hanım', 'Alys'],
      bio: 'Cairhien’in Damodred Hanesi’nden, Mavi Ajah’a mensup bir Aes Sedai. Taringail’in kız kardeşi ve Kral Laman’ın yeğenidir. Lan Mandragoran onun Muhafızıdır.',
    },
    thom: {
      aliases: ['Thom', 'Thomdril Merrilin', 'Gri Tilki', 'Gray Fox', 'Gezgin âşık', 'Âşık', 'Ozan', 'Gleeman'],
      bio: 'Eskiden Andor’un saray ozanı olan gezgin bir âşık. Morgase Trakand’ın eski sevgilisi ve Haneler Oyunu’nda deneyimli.',
    },
    taringail: {
      bio: 'Cairhien’in Damodred Hanesi’nden bir soylu. Morgase Trakand’ın merhum eşi ve Moiraine’in ağabeyi.',
    },
    'lothair-mantelar': {
      name: 'Lothair Mantelar', kind: 'history',
      bio: 'Beyazpelerinlerin düşüncesine temel olan Işığın Yolu’nun yazarı.',
    },
    tenobia: { name: 'Kraliçe Tenobia', bio: 'Sınırboyları ülkelerinden Saldaea’nın kraliçesi.' },
  },
  locations: [
    ['thom', 'stoneThomRoom'],
    ['moiraine', 'stoneThomRoom'],
    ...['gawyn', 'galad', 'logain'].map(id => [id, 'towerGrounds']),
    ...['min', 'siuan', 'leane'].map(id => [id, 'amyrlinStudy']),
    ['saldaea-false-dragon', 'denhuirRegion', 'reported', 'Kaçırıldığı bildirilen köyün yaklaşık çevresi. Sonraki konumu bilinmiyor.', { retainReport: true }],
    ['sahra-covenry', 'towerOutlyingFarm'],
  ],
  mentions: [
    'carleon', 'tedosian', 'morgase', 'taringail', 'laman', 'nynaeve', 'elayne', 'owyn', 'laras',
    'lothair-mantelar', 'egwene', 'eamon-valda', 'tenobia', 'rand',
  ],
};
