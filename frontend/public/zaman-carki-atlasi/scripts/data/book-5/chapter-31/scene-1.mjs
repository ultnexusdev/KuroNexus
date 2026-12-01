export default {
  title: 'Uzak Karlar',
  place: 'snowboundLand',
  summary: 'Rand ile Aviendha Eianrod’dan bir geçitle kar fırtınasındaki yabancı bir yere geçer.',
  facts: {},
  locations: ['rand', 'aviendha'].flatMap(id => [[id, 'eianrodRandRoom'], [id, 'snowboundLand']]),
  mentions: ['couladin', 'elayne', 'nynaeve'],
};
