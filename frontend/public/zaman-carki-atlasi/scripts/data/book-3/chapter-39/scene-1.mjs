export default {
  title: 'Desende İplikler',
  place: 'darterAtJurene',
  summary: 'Üç yolcu ve Aieller Jurene yakınındaki kampta karşılaşır. Yolcular Jurene rıhtımında Hızlı’ya biner.',
  facts: {
    dailin: { bio: 'Taardad Aiellerinden bir Mızrağın Kızı. Aviendha’nın ikinci kız kardeşi, yani teyzesinin kızıdır.' },
    adden: { name: 'Adden', bio: 'Jurene yakınındaki çitle çevrili kampta bulunan haydutların lideri.' },
    coke: { name: 'Coke', bio: 'Adden’in grubundaki haydutlardan biri.' },
    rhuarc: { name: 'Rhuarc', bio: 'Taardad Aiellerinin klan şefi.' },
    coram: { name: 'Coram', bio: 'Şafakla Gelen’i aramak için Batı Toprakları’na geçen Aiellerden biri.' },
    dhael: { name: 'Dhael', bio: 'Şafakla Gelen’i aramak için Batı Toprakları’na geçen Aiellerden biri.' },
    luaine: { name: 'Luaine', bio: 'Şafakla Gelen’i aramak için Batı Toprakları’na geçen Aiellerden biri.' },
    amys: { name: 'Amys', bio: 'Rhuarc’ın sözünü ettiği Aiel Bilgelerinden bir Düşgören.' },
    bair: { name: 'Bair', bio: 'Rhuarc’ın sözünü ettiği Aiel Bilgelerinden bir Düşgören.' },
    melaine: { name: 'Melaine', bio: 'Rhuarc’ın sözünü ettiği Aiel Bilgelerinden bir Düşgören.' },
    seana: { name: 'Seana', bio: 'Rhuarc’ın sözünü ettiği Aiel Bilgelerinden bir Düşgören.' },
  },
  locations: [
    ...['egwene', 'elayne', 'nynaeve'].map(id => [id, 'darterAtJurene']),
    ...['adden', 'coke', 'dailin'].map(id => [id, 'jurenePalisade', 'approximate']),
    ...['aviendha', 'rhuarc'].map(id => [id, 'jurene', 'confirmed', 'Gruba Jurene’ye kadar eşlik eder.']),
  ],
  mentions: [
    'coram', 'dhael', 'luaine', 'amys', 'bair', 'melaine', 'seana', 'dawn-prophecy',
    'laman', 'verin', 'rand', 'tigraine', 'moiraine', 'tam', 'kari', 'lan', 'chin-ellisor',
  ],
};
