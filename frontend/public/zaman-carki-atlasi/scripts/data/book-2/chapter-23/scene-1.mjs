export default {
  title: 'Sınama',
  place: 'towerTestingChamber',
  summary: 'Nynaeve, Beyaz Kule’deki üç kemerden geçerek sınanır.',
  facts: {
    nynaeve: { bio: 'Emond Meydanı’nın eski Hikmeti ve şifacısı. Artık Beyaz Kule’de acemilikten sonraki eğitim derecesine kabul edilmiştir.' },
    'malena-aylar': { name: 'Malena Aylar', kind: 'lore', bio: 'Nynaeve’in sınamasında görülen Emond Meydanı’nın Hikmeti. Sahne Kule’nin sınamasına aittir.' },
    'nela-alcaar': { name: 'Nela al’Caar', kind: 'lore', bio: 'Nynaeve’in sınamasındaki Emond Meydanı sahnesinde Paet’in eşi.' },
    'corin-ayellin': { name: 'Corin Ayellin', kind: 'lore', bio: 'Nynaeve’in sınamasındaki Emond Meydanı sahnesinde Kadınlar Çemberi üyesi.' },
    sharina: { name: 'Sharina Sedai', aliases: ['Sharina'], kind: 'lore', bio: 'Nynaeve’in Kule sınamasında adı geçen bir Aes Sedai.' },
    'trial-elnore': { name: 'Elnore, sınamadaki çocuk', aliases: ['Elnore'], kind: 'lore', bio: 'Nynaeve’in üçüncü kemerin içindeki sınama sahnesinde kızı.' },
    'trial-maric': { name: 'Maric, sınamadaki çocuk', aliases: ['Maric'], kind: 'lore', bio: 'Nynaeve’in üçüncü kemerin içindeki sınama sahnesinde oğlu.' },
    'elnore-almeara': { name: 'Elnore, Nynaeve’in annesi', aliases: ['Elnore'], kind: 'history', bio: 'Nynaeve al’Meara’nın annesi.' },
  },
  locations: [
    ['nynaeve', 'towerTestingChamber'], ['sheriam', 'towerTestingChamber'], ['siuan', 'towerTestingChamber'],
  ],
  mentions: ['aginor', 'alvere', 'bran', 'cenn', 'mavra', 'alsbet', 'paet', 'lan', 'moiraine', 'malena-aylar', 'nela-alcaar', 'corin-ayellin', 'sharina', 'trial-elnore', 'trial-maric', 'elnore-almeara'],
};
