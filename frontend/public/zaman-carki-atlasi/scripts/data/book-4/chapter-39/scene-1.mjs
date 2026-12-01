export default {
  title: 'Bir Kadeh Şarap',
  place: 'tanchicoThreePlumCourt',
  summary: 'Dalgadansözü’nün yolcuları Tanchico’da karaya çıkar. Bayle Domon onları Üç Erik Sarayı’na götürür.',
  facts: {
    rendra: { name: 'Rendra', bio: 'Tanchico’nun Calpene yarımadasındaki Üç Erik Sarayı’nın işletmecisi.' },
    'bayle-domon': { bio: 'Illianlı tüccar ve Spray’in kaptanı. Deniz ticaretinin yanı sıra kaçakçılık da yapar.' },
  },
  locations: [
    ...['jorin', 'coine'].map(id => [id, 'tanchicoWavedancerDock']),
    ...['elayne', 'nynaeve', 'thom', 'juilin-sandar', 'rendra', 'bayle-domon'].map(id => [id, 'tanchicoThreePlumCourt']),
  ],
  mentions: ['liandrin', 'sammael', 'morgase', 'gareth-bryne', 'gaebril', 'egwene', 'birgitte', 'rianna-andomeran', 'temaile-kinderode', 'rand'],
};
