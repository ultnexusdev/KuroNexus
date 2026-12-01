export default {
  title: 'İlk Gemi',
  place: 'grayGull',
  summary: 'Mat ve Thom, Tar Valon’dan kalkan Gri Martı’ya biner. Rand’ın kesin konumu belirtilmez.',
  facts: {
    'huan-mallia': { name: 'Huan Mallia', aliases: ['Huan', 'Kaptan Mallia', 'Mallia'], bio: 'Gri Martı’nın Tearlı kaptanı.' },
    sanor: { name: 'Sanor', bio: 'Huan Mallia’nın gemisi Gri Martı’da görevli denizci.' },
    vasa: { name: 'Vasa', bio: 'Huan Mallia’nın gemisi Gri Martı’da görevli denizci.' },
    samon: { name: 'Yüce Lord Samon', aliases: ['Samon'], bio: 'Kaptan Huan Mallia’nın sözünü ettiği Tearlı Yüce Lord.' },
  },
  locations: [
    ...['mat', 'thom', 'huan-mallia', 'sanor', 'vasa'].map(id => [
      id, 'grayGull', 'approximate', 'Gri Martı Aringill’e doğru ilerliyor.',
    ]),
    ['rand', 'enRouteToTear', 'approximate', 'Rand yolculuk sırasında görülür. Bulunduğu yer adlandırılmaz.'],
  ],
  mentions: ['siuan', 'morgase', 'elayne', 'samon', 'egwene', 'nynaeve', 'perrin', 'tam', 'kari', 'min', 'selene'],
};
