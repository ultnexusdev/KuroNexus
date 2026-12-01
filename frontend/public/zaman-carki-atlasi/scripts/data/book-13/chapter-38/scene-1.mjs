export default {
  title: "Yaralar",
  place: "towerEgweneQuarters",
  summary: "Perrin uyandıktan sonra Beyazköprü çevresine geçer. Graendal’ın sığınağının kesin konumu açıklanmaz.",
  facts: {
    "gawyn": {"bio": "Morgase Trakand’ın oğlu, Elayne’in kardeşi ve Gençler’in eski önderi. Egwene’in Muhafızı olur."},
    "egwene": {"bio": "İki Nehirli Düşgören ve yeniden birleşen Beyaz Kule’nin Amyrlin’i. Gawyn Trakand onun Muhafızıdır."},
    "hopper": {"bio": "Perrin’e kurt düşünde yol gösteren kurt. Kurt düşünde Katil tarafından öldürülür."},
    "nicola": {"bio": "Salidar’da eğitime başlayan ve Kehanet yeteneği gösteren bir acemi. Tel’aran’rhiod’daki çatışmada ölür."},
    "katerine": {"bio": "Kızıl Ajah mensubu olarak bilinen Kara Ajah üyesi ve Silviana’dan sonraki Çömezler Sorumlusu. Tel’aran’rhiod’daki çatışmada ölür."},
  },
  locations: [
    ["egwene", "towerEgweneQuarters", "confirmed"],
    ["gawyn", "towerEgweneQuarters", "confirmed"],
    ["perrin", "perrinSwordMeadow", "confirmed"],
    ["faile", "perrinSwordMeadow", "confirmed"],
    ["masuri-sokawa", "perrinSwordMeadow", "confirmed"],
    ["perrin", "whitebridgePerrinCamp", "approximate"],
    ["graendal", "graendalUndisclosedHideout", "confirmed"],
  ],
  mentions: ["hopper", "nicola", "katerine", "mesaana"],
};
