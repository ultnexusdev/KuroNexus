export default {
  title: 'Tear’da Fırtına',
  place: 'ailhuinHouse',
  summary: 'Ailhuin üç yolcuyu Juilin Sandar’la tanıştırır. Mat ve Thom Tear’a varır.',
  facts: {
    'aleria-elffin': { name: 'Aleria Elffin', aliases: ['Aleria', 'Elffin'], kind: 'past', bio: 'Mizahi hikâyeleri olan bir yazar.' },
    derne: { name: 'Kaptan Derne', aliases: ['Derne'], bio: 'Aringill ile Tear arasında yol alan Swift’in kaptanı.' },
    'cavan-lopar': { name: 'Cavan Lopar', aliases: ['Lopar'], bio: 'Tear’da Beyaz Hilal Hanı’nın işletmecisi.' },
  },
  locations: [
    ...['egwene', 'nynaeve', 'elayne', 'ailhuin-guenna', 'juilin-sandar'].map(id => [id, 'ailhuinHouse']),
    ['derne', 'swiftTearDock'],
    ['cavan-lopar', 'whiteCrescent'],
    ...['mat', 'thom'].map(id => [id, 'tearStreet', 'confirmed', 'Sonraki günlerde Tear’da aramayı sürdürür.']),
    ['comar', 'goldenCup'],
  ],
  mentions: ['liandrin', 'rianna-andomeran', 'willim', 'jain', 'gaebril', 'rand', 'moiraine', 'tam', 'aleria-elffin'],
};
