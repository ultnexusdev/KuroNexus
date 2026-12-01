import { entourage } from '../chapter-1/scene-1.mjs';

export default {
  title: 'Örgünün Çözülmesi',
  place: 'ebouDarGatewayLanding',
  summary: 'Kafile Ebou Dar’ın kuzeydoğusuna geçer. Tarasin Sarayı’nda grubun ayrılışı fark edilir.',
  facts: {
    aviendha: {
      bio: 'Taardad Aiellerinin Dokuz Vadi boyundan eski bir Mızrağın Kızı ve Bilge çırağı. Tek Güç’le açılan geçitlerin örgülerini çözebilir ve artakalan izleri okuyabilir.',
    },
    talaan: {
      name: 'Talaan',
      bio: 'Deniz Halkı’ndan bir Rüzgârbulan çırağı. Tek Güç’teki gücü Nynaeve’inkiyle boy ölçüşür.',
    },
    gholam: {
      bio: 'Gölge Savaşı’nda Aes Sedaileri öldürmek için yaratılan kemiksiz bir varlık. Taze kanla beslenir ve yönlendirmeyi hissedebilir. Tek Güç ona işlemez. Mat’in tilki başlı madalyonu ona zarar verebilir.',
    },
  },
  locations: [
    ...[...entourage, 'talaan'].map(id => [id, 'ebouDarGatewayLanding', 'approximate']),
    ...['moridin', 'gholam'].map(id => [id, 'ebouDarMoridinRoom']),
    ['moridin', 'moridinAfterTarasin'],
  ],
  mentions: ['sammael', 'mat', 'rand', 'romanda'],
};
