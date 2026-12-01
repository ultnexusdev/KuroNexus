export default {
  title: "Verin Sedai’nin Ziyareti",
  place: "towerNoviceRooms",
  summary: "Verin, Egwene ile acemi odalarında görüşür. Meidani’nin geçitle vardığı yer belirtilmez.",
  facts: {
    "verin": {"bio": "Far Madding’de büyümüş Kahverengi Ajah mensubu Aes Sedai. Kara Ajah’a girerek üyelerini ve faaliyetlerini yıllarca belgelediğini Egwene’e açıklar. Görüşmenin sonunda ölür."},
    "tomas": {"bio": "Verin Mathwin’in Muhafızı. Verin, onun Karanlıkdostu olduğunu açıklar."},
    "duhara": {"bio": "Kırmızı Ajah mensubu olarak bilinen ve Elaida’nın Caemlyn’e gönderdiği Aes Sedai. Verin’in listesinde Kara Ajah üyesi olarak yer alır."},
    "velina": {"bio": "Beyaz Kule Meclisi’nde Beyaz Ajah’ı temsil eden Aes Sedai. Verin’in listesinde Kara Ajah üyesi olarak yer alır."},
  },
  locations: [
    ["egwene", "towerNoviceRooms", "confirmed"],
    ["verin", "towerNoviceRooms", "confirmed"],
    ["nicola", "towerNoviceRooms", "confirmed"],
    ["meidani", "towerNoviceRooms", "confirmed"],
    ["meidani", "towerGatewayUnspecified", "confirmed"],
  ],
  mentions: ["mesaana", "tomas"],
};
