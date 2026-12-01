import { entourage } from '../chapter-1/scene-1.mjs';

export default {
  title: 'Hoş Bir At Gezisi',
  place: 'kinFarm',
  summary: 'Kafile, Rhannon Tepeleri’nin kuzeyinden geçerek Kandaş çiftliğine ulaşır.',
  facts: {},
  locations: [
    ...entourage.map(id => [id, 'rhannonHillsNorth', 'approximate']),
    ...[...entourage, 'talaan'].map(id => [id, 'kinFarm', 'approximate']),
  ],
  mentions: [],
};
