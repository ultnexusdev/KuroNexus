import { entourage } from '../chapter-1/scene-1.mjs';

export default {
  title: 'Sessiz Bir Yer',
  place: 'kinFarm',
  summary: 'Alise, kafileyi Kandaş çiftliğinde karşılar. Aes Sedailer tutsak Ispan’ı sorgulamayı görüşür.',
  facts: {
    garenia: {
      name: 'Garenia Rosoinde', aliases: ['Garenia'],
      bio: 'Tek Güç’ü yönlendirebilen ve Ebou Dar’daki Bilge Kadınların çevresine dönen bir kadın. Zarya Alkaese’nin akrabası olduğunu söyler.',
    },
  },
  locations: [
    ...[...entourage, 'talaan', 'alise', 'berowin', 'garenia'].map(id => [id, 'kinFarm', 'approximate']),
  ],
  mentions: ['elaida'],
};
