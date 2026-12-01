export default {
  title: 'İhtiyarlar Arasında',
  place: 'tsofuPortalApproach',
  summary: 'İhtiyarlar, Yollar’ın tehlikesini anlatır. Tsofu’nun Yol Kapısı açıldığında grup başka bir geçiş aramaya karar verir.',
  facts: {
    alar: { bio: 'Tsofu’nun en kıdemli Ogier ihtiyarı. Iva’nın annesi ve Erith’in büyükannesi.' },
    trayal: { name: 'Trayal', bio: 'Kara Rüzgâr’ın etkisi altında kalmış bir Ogier.' },
    'marisa-ayellin': { name: 'Marisa Ayellin', aliases: ['Marisa', 'Neysa Ayellin'], bio: 'Mat’in tanıdığı İki Nehirli bir genç kadın.' }
  },
  locations: [
    ...['rand', 'mat', 'perrin', 'verin', 'loial', 'hurin', 'ingtar', 'uno', 'ragan', 'masema'].map(id => [
      id, 'tsofuPortalApproach', 'approximate', 'Grup Geçit Taşı’na yöneliyor.',
    ]),
    ['alar', 'tsofuWaygate'], ['juin', 'tsofuWaygate'],
    ['erith', 'tsofuInterior'], ['trayal', 'tsofuCouncil'],
    ['machin-shin', 'waysTsofuGate'],
  ],
  mentions: ['peddler', 'marisa-ayellin'],
};
