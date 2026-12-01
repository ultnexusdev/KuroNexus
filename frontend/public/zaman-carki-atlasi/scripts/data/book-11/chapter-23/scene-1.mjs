export default {
  title: "Oturum Çağrısı",
  place: "tarValonRebelHall",
  summary: "Tar Valon’u kuşatan isyancı Meclis, Merise ve Jahar Narishma’yı dinler.",
  facts: {
    "merise": {
      "name": "Merise Haindehl",
      "bio": "Yeşil Ajah mensubu ve Jahar Narishma’yı Muhafız olarak bağlayan Aes Sedai.",
      "aliases": [
        "Merise"
      ]
    }
  },
  locations: [
    ["romanda", "tarValonRebelCamp", "approximate"],
    ["nisao-dachen", "tarValonRebelCamp", "approximate"],
    ["sharina", "tarValonRebelCamp", "approximate"],
    ["tiana-noselle", "tarValonRebelCamp", "approximate"],
    ["romanda", "tarValonRebelHall", "approximate"],
    ["lelaine-akashi", "tarValonRebelHall", "approximate"],
    ["sheriam", "tarValonRebelHall", "approximate"],
    ["moria-karentanis", "tarValonRebelHall", "approximate"],
    ["merise", "tarValonRebelHall", "approximate"],
    ["jahar-narishma", "tarValonRebelHall", "approximate"],
    ["delana", "tarValonRebelHall", "approximate"],
    ["delana", "tarValonRebelDeparture", "reported", "Romanda’ya, Delana ile Halima’nın geçit alanına doğru giderken görüldüğü söylenir.", {"retainReport": true}],
    ["arangar", "tarValonRebelDeparture", "reported", "Romanda’ya, Halima ile Delana’nın geçit alanına doğru giderken görüldüğü söylenir.", {"retainReport": true}],
  ],
  mentions: [ "eben-hopwil", "daigian", "cabriana-mecandes", "rand"],
};
