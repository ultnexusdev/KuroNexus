export default {
  title: 'Batıormanı',
  place: 'westwood',
  summary: 'Rand, yaralı Tam’ı Batıormanı’ndan Emond Meydanı’na taşımaya çalışıyor.',
  facts: {
    kari: {
      name: 'Kari al’Thor',
      aliases: ['Kari'],
      kind: 'past',
      bio: 'Rand’ın annesi. Rand küçükken ölmüştür.',
    },
    laman: {
      name: 'Laman',
      kind: 'history',
      bio: 'Tam’ın eski savaş anılarında adı geçen bir kişi.',
    }
  },
  locations: [
    ['rand', 'westwood', 'approximate', 'Tam’ı taşırken Taşocağı Yolu yerine ormanın içinden ilerliyor.'],
    ['tam', 'westwood', 'approximate', 'Rand onu sedyeyle Emond Meydanı’na doğru götürüyor.']
  ],
  mentions: ['kari', 'laman', 'green-man'],
};
