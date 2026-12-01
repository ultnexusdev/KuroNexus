const nobles = ['arymilla', 'elenia', 'jarid', 'naean'];

export default {
  title: 'Tepedeki Aslan',
  place: 'caemlynPalaceCourtyard',
  summary: 'Rand ve Davram Bashere Caemlyn sarayının avlusundadır. Mazrim Taim’in kapıya geldiği bildirilir.',
  facts: {
    arymilla: { name: 'Leydi Arymilla', aliases: ['Arymilla'], bio: 'Caemlyn sarayındaki önde gelen Andorlu soylulardan biri.' },
    elenia: { name: 'Leydi Elenia', aliases: ['Elenia'], bio: 'Caemlyn sarayındaki önde gelen Andorlu soylulardan biri.' },
    jarid: { name: 'Lord Jarid', aliases: ['Jarid'], bio: 'Caemlyn sarayındaki önde gelen Andorlu soylulardan biri.' },
    naean: { name: 'Leydi Naean', aliases: ['Naean'], bio: 'Caemlyn sarayındaki önde gelen Andorlu soylulardan biri.' },
    deira: { name: 'Deira', bio: 'Davram Bashere’nin eşi ve Faile’in annesi.' },
    jalani: { name: 'Jalani', bio: 'Rand’a eşlik eden Mızrağın Kızları’nın en genç üyelerinden biri.' },
    somara: { name: 'Somara', bio: 'Rand’ın yakınındaki Aiel korumasında yer alan bir Mızrağın Kızı.' },
  },
  locations: [
    ...[...nobles, 'rand', 'davram-bashere', 'sulin', 'enaila', 'jalani', 'somara']
      .map(id => [id, 'caemlynPalaceCourtyard']),
    ['saldaea-false-dragon', 'caemlynPalaceGate', 'reported', 'Davram Bashere’nin subayı Taim’in saray kapısında olduğunu bildirir.'],
  ],
  mentions: ['artur', 'jearom', 'lews-therin', 'ilyena', 'ailron', 'sammael', 'rahvin', 'mat', 'agelmar', 'egwene', 'siuan', 'moiraine', 'deira'],
};
