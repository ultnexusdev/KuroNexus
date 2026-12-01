export default {
  title: 'Av',
  place: 'maredoCauseway',
  summary: 'Perrin’in grubu Illian’dan ayrılır. Mat ile Thom, Caemlyn’e yaklaşır.',
  facts: {
    sammael: { bio: 'Efsaneler Çağı’nda Gölge’ye katılan on üç Terkedilmiş’ten biri. Moiraine’e göre Illian’ı yönetmektedir.' },
  },
  locations: [
    ['nieda-sidoro', 'easingTheBadger'],
    ['sammael', 'illian', 'reported', 'Moiraine, Sammael’in Illian’da hüküm sürdüğünü söyler.', { retainReport: true }],
    ...['moiraine', 'lan', 'perrin', 'loial', 'faile'].map(id => [
      id, 'maredoCauseway', 'approximate', 'Illian’ın kuzeyindeki geçidi izleyip Tear yönüne döner.',
    ]),
    ...['mat', 'thom'].map(id => [
      id, 'caemlynEastApproach', 'approximate', 'Caemlyn yakınındaki köyler arasında, Aringill yönünden gelen yolda.',
    ]),
  ],
  mentions: ['rand', 'aludra', 'elayne'],
};
