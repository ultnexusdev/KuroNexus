const fighters = ['perrin', 'faile', 'gaul', 'bain', 'chiad', 'ihvon', 'dannil-lewin', 'ban-al-seen', 'wil-al-seen'];

export default {
  title: 'Trolloc Avcısı',
  place: 'waterwoodWestRoad',
  summary: 'Perrin’in grubu Suormanı’ndaki çatışmanın ardından ormandan batıya çıkar.',
  facts: {
    'kenley-ahan': { name: 'Kenley Ahan', aliases: ['Kenley'], bio: 'Perrin’in İki Nehirli gönüllü okçularından ve on kişilik birliğin önderi.' },
    'bili-al-dai': { name: 'Bili al’Dai', bio: 'Perrin’in İki Nehirli gönüllü okçularından ve on kişilik birliğin önderi.' },
  },
  locations: [
    ...['alanna', 'verin', 'tomas', 'loial'].map(id => [
      id, 'village', 'reported', 'Faile’den gelen haber Emond Meydanı’nı gösteriyor.', { retainReport: true },
    ]),
    ['lord-luc', 'waterwoodAybaraCamp', 'approximate', 'Kamptan ayrılmadan önceki son gözlem.'],
    ...['kenley-ahan', 'bili-al-dai'].map(id => [
      id, 'waterwoodAmbush', 'approximate', 'Çatışmadan sonraki sayımda eksik. Sonraki konumu bilinmiyor.',
    ]),
    ...fighters.map(id => [id, 'waterwoodWestRoad', 'approximate']),
  ],
  mentions: ['con-aybara', 'joslyn-aybara', 'adora-aybara', 'deselle-aybara', 'paet-aybara'],
};
