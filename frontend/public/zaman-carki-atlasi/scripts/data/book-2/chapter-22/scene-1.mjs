export default {
  title: 'Bekçiler',
  place: 'tifansWellHouse',
  summary: 'Moiraine ve Lan, Arafel’de iki Aes Sedai’nin evinde konaklar. Moiraine eski kayıtları incelerken evin dışında saldırıya uğrar.',
  facts: {
    adeleas: { name: 'Adeleas', bio: 'Kahverengi Ajah mensubu Aes Sedai ve Vandene’in kız kardeşi. Arafel’de tarih üzerine çalışır.' },
    vandene: { name: 'Vandene', bio: 'Yeşil Ajah mensubu Aes Sedai ve Adeleas’ın kız kardeşi. Jaem onun Muhafızıdır.' },
    'jaem-warder': { name: 'Jaem, Vandene’in Muhafızı', aliases: ['Jaem'], bio: 'Yeşil Ajah mensubu Vandene’in Muhafızı.' },
    myrelle: { name: 'Myrelle', bio: 'Moiraine’in, ölümü hâlinde Lan’ın Muhafız bağını devralması için anlaştığı Aes Sedai.' },
    santhra: { name: 'Santhra', kind: 'history', bio: 'Terkedilmişler üzerine bir eserin yazarı.' }
  },
  locations: ['moiraine', 'lan', 'adeleas', 'vandene', 'jaem-warder'].map(id => [id, 'tifansWellHouse']),
  mentions: ['myrelle', 'santhra', 'rand', 'nynaeve', 'anaiya', 'lanfear', 'lews-therin', 'saldaea-false-dragon'],
};
