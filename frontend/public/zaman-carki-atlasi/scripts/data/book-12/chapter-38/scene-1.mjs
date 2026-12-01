export default {
  title: "Tel’aran’rhiod’dan Haberler",
  place: "towerEgweneCell",
  summary: "Siuan’ın düşteki görünümü pin oluşturmaz. Egwene acemi odalarına döner.",
  facts: {
    "katerine": {"bio": "Kızıl Ajah mensubu olarak bilinen Kara Ajah üyesi. Beyaz Kule’de Çömezler Sorumluluğunu Silviana’dan devralır."},
    "barasine": {"bio": "Beyaz Kule’de Kızıl Ajah mensubu bir Aes Sedai.", "name": "Barasine"},
  },
  locations: [
    ["egwene", "towerEgweneCell", "confirmed"],
    ["katerine", "towerEgweneCell", "confirmed"],
    ["saerin-asnobar", "tarValon", "confirmed"],
    ["egwene", "towerNoviceRooms", "confirmed"],
    ["verin", "towerNoviceRooms", "confirmed"],
    ["barasine", "towerNoviceRooms", "confirmed"],
    ["silviana", "towerDungeonUnspecified", "reported", "Saerin, Silviana’nın hapsedildiğini bildirir."],
  ],
  mentions: ["gawyn", "silviana", "siuan"],
};
