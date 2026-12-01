const travelers = ['rand', 'loial', 'hurin', 'selene'];

export default {
  title: 'Saidin',
  place: 'tremonsienInn',
  summary: 'Yolcular Cairhien sınırını geçer. Tremonsien’e yaklaşırken büyük bir heykelin çıkarıldığı kazıya rastlarlar.',
  facts: {},
  locations: travelers.map(id => [id, 'tremonsienInn']),
  mentions: ['mat', 'bayle-domon'],
};
