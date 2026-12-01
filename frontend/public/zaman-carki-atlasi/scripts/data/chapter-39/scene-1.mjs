export default {
  title: 'Ağ Dokunurken',
  place: 'caemlynPalaceGarden',
  summary: 'Rand, Logain’in geçişini izlemek için bir duvara tırmanıyor ve saray bahçesine düşüyor.',
  facts: {
    logain: { name: 'Logain', aliases: ['Sahte Ejder']},
    'mother-grubb': { name: 'Grubb Ana', aliases: ['Mother Grubb', 'Grubb'], bio: 'Basel Gill’in tanıdığı Caemlynli şifacı.' },
    lamgwin: { name: 'Lamgwin Dorn', aliases: ['Lamgwin', 'Dorn'], bio: 'Caemlyn’de Basel Gill’in hanını koruyan görevli.' }
  },
  locations: [
    ['rand', 'caemlynPalaceGarden'], ['mat', 'queensBlessingAttic'],
    ['logain', 'caemlynPalace', 'confirmed', 'Kafesin bulunduğu araba saray arazisine girerken görülüyor.'],
    ['basel-gill', 'queensBlessing'], ['lamgwin', 'queensBlessingYard']
  ],
  mentions: ['mother-grubb', 'morgase'],
};
