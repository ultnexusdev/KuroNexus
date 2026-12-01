export default {
  title: 'Çare Arayışı',
  place: 'ailhuinHouse',
  summary: 'Mat, Thom’un rahatsızlığı için Ailhuin’den yardım ister ve Beyaz Hilal’e döner.',
  facts: {},
  locations: [
    ...['thom', 'ailhuin-guenna'].map(id => [id, 'ailhuinHouse']),
    ...['mat', 'cavan-lopar'].map(id => [id, 'whiteCrescent']),
    ...['egwene', 'elayne', 'nynaeve'].map(id => [
      id, 'stoneOfTear', 'reported', 'Ailhuin, üç yolcunun Tear Taşı’na götürüldüğünü söyler.', { retainReport: true },
    ]),
  ],
  mentions: ['siuan', 'be-lal'],
};
