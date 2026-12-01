export default {
  title: 'Koruluklarda',
  place: 'cairhienSouthRebelCamp',
  summary: 'Rand ve Min, Cairhien’in güneyindeki koruluklarda Caraline’le karşılaşır ve soyluların kampına girer.',
  facts: {
    rand: {
      aliases: ['Rand', 'Rand al’Thor', 'Yenidendoğan Ejder', 'Yeniden Doğan Ejder', 'Dragon Reborn',
        'Gölgekatili', 'Gölge Katili', 'Shadowkiller', 'Şafakla Gelen', 'He Who Comes With the Dawn',
        'Car’a’carn', 'Coramoor', 'Tomas Trakand'],
    },
    min: {
      aliases: ['Min', 'Geyik ve Aslan’daki genç kadın', 'Elmindreda', 'Serenla', 'Jaisi Trakand'],
    },
    darlin: {
      name: 'Yüksek Lord Darlin Sisnera', aliases: ['Darlin', 'Lord Darlin', 'Darlin Sisnera'],
      bio: 'Tear’ın Yüksek Lordlarından biri ve usta bir kılıç dövüşçüsü. Cairhien’deki soylu muhaliflerin kampında Caraline Damodred’in yanındadır.',
    },
    peddler: {
      aliases: ['Fain', 'Çerçi', 'Seyyar satıcı', 'Ordeith', 'Ordeith Efendi', 'Jeraal Mordeth', 'Efendi Mordeth'],
      bio: 'İki Nehir’in eski çerçisi ve bir Karanlıkdostu. Moiraine’e göre benliği Shadar Logoth’ta Mordeth’inkiyle kaynaşmıştır. Beyazpelerinlerin yanında Ordeith, Toram Riatin’in yanında Jeraal Mordeth adını kullanır.',
    },
    'daved-hanlon': {
      name: 'Daved Hanlon', aliases: ['Hanlon'],
      bio: 'Gaebril’in Beyaz Aslanları’ndan bir paralı asker. Toram Riatin’in tuttuğu adamlar arasındadır.',
    },
  },
  locations: [
    ...['rand', 'min', 'caraline-damodred', 'darlin', 'toram-riatin', 'daved-hanlon', 'peddler', 'cadsuane']
      .map(id => [id, 'cairhienSouthRebelCamp', 'approximate']),
    ['peddler', 'cairhienSouthCampDeparture', 'confirmed', 'Çadır çevresinde gözden kaybolur.'],
  ],
  mentions: ['moiraine', 'elayne', 'herid-fel', 'colavaere', 'nandera', 'rahvin'],
};
