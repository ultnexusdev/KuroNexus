export default {
  title: 'Kurt Düşleri',
  place: 'jarraInn',
  summary: 'Perrin geceyi Jarra’da geçirir. Rand, Tear yönünde yoluna devam eder.',
  facts: {
    hopper: { bio: 'Elyas’ın sürüsünden bir kurt. Perrin onunla ilk kez zihin yoluyla iletişim kurar ve onu daha sonra kurt düşlerinde görür.' },
  },
  locations: [
    ...['perrin', 'moiraine', 'simion'].map(id => [id, 'jarraInn']),
    ['rand', 'enRouteToTear', 'approximate', 'Rand Tear’a doğru ilerliyor. Yolun hangi noktasında olduğu belirtilmiyor.'],
  ],
  mentions: ['hopper', 'noam', 'nynaeve'],
};
