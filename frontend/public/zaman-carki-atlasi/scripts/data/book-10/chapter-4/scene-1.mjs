export default {
  title: "Bir Bebeğin Hikâyesi",
  place: "ebouDarIllianRoadDeparture",
  summary: "Furyk Karede Gezgin Kadın Hanı’nda Almurat Mor’la görüşür, ardından Rahad üzerinden Illian Yolu’na çıkar.",
  facts: {
    "almurat-mor": {
      "name": "Almurat Mor",
      "bio": "Seanchan İmparatorluğu’nun Gerçeği Arayan görevlisi.",
      "aliases": [
        "Almurat",
        "Gerçeği Arayan"
      ]
    },
    "melitene": {
      "name": "Melitene",
      "bio": "Tuon’un şahsına bağlı der’sul’dam ve Seanchan damane eğitmeni."
    },
    "furyk-karede": {
      "bio": "Seanchan Ölüm Nöbeti Muhafızları’nda sancak generali. Tuon çocukken onun kişisel muhafızlığını yapmıştır."
    }
  },
  locations: [
    ["furyk-karede", "ebouDarWanderingWoman"],
    ["almurat-mor", "ebouDarWanderingWoman"],
    ["furyk-karede", "ebouDarIllianRoadDeparture", "approximate"],
    ["musenge", "ebouDarIllianRoadDeparture", "approximate"],
    ["melitene", "ebouDarIllianRoadDeparture", "approximate"],
  ],
  mentions: ["tuon", "selucia", "anath", "suroth", "egeanin"],
};
