export default {
  title: 'Ağ İçin Yem',
  place: 'ailhuinHouse',
  summary: 'Nynaeve ve Juilin, Tear’da Ailhuin’in evine döner.',
  facts: {},
  locations: [
    ...['ailhuin-guenna', 'juilin-sandar', 'amico-nagoyin', 'joiya-byir'].map(id => [id, 'ailhuinHouse']),
    ...['egwene', 'elayne', 'nynaeve', 'liandrin', 'rianna-andomeran'].map(id => [id, 'tearCoach']),
  ],
  mentions: ['rand', 'be-lal'],
};
