export default {
  title: 'Olması Gereken',
  place: 'campEastOfFalme',
  summary: 'Rand Falme’nin doğusundaki kampta uyanır. Min, ayrı bir grubun Tar Valon’a doğru yola çıktığını söyler.',
  facts: {
    rand: { bio: 'Tam al’Thor’un büyüttüğü İki Nehirli genç ve artık açıkça tanınan Yenidendoğan Ejder. Kurtlar onu Gölgekatili adıyla tanır.' },
    peddler: { bio: 'İki Nehir’de çerçi kimliğiyle tanınan bir Karanlıkdostu. Moiraine’e göre benliği, Shadar Logoth’ta Mordeth’inkiyle kaynaşmıştır.' },
  },
  locations: [
    ...['rand', 'min', 'moiraine', 'lan', 'loial', 'perrin', 'uno', 'masema'].map(id => [
      id, 'campEastOfFalme', 'approximate', 'Min kampı Falme’nin beş günlük yol doğusunda tarif ediyor.',
    ]),
    ...['egwene', 'nynaeve', 'elayne', 'mat', 'hurin', 'verin'].map(id => [
      id, 'enRouteToTarValon', 'reported', 'Min, grubun Tar Valon’a doğru yola çıktığını söylüyor.', { retainReport: true },
    ]),
  ],
  mentions: ['peddler', 'mordeth', 'tam', 'baalzamon', 'dark', 'turak', 'ingtar'],
};
