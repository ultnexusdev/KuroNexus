export default {
  title: "Bronz Bir Ayı",
  place: "caemlynMapRoom",
  summary: "Elayne’in saraydaki görüşmelerden sonra Arymilla’nın kuşatma kampı görülür.",
  facts: {
    "reanne": {
      "bio": "Ebou Dar’daki Kandaşların eski önderi. Caemlyn kuşatması sırasında öldürülür."
    }
  },
  locations: [
    ["elayne", "caemlynMapRoom"],
    ["birgitte", "caemlynMapRoom"],
    ["dyelin", "caemlynMapRoom"],
    ["halwin-norry", "caemlynMapRoom"],
    ["elayne", "caemlynElayneRooms"],
    ["vandene", "caemlynElayneRooms"],
    ["kirstian", "caemlynElayneRooms"],
    ["garenia", "caemlynElayneRooms"],
    ["arymilla", "caemlynArymillaCamp", "approximate"],
    ["naean", "caemlynArymillaCamp", "approximate"],
    ["elenia", "caemlynArymillaCamp", "approximate"],
    ["nasin", "caemlynArymillaCamp", "approximate"],
    ["sylvase", "caemlynArymillaCamp", "approximate"],
    ["reanne", "caemlyn", "reported", "Vandene, Reanne’in Caemlyn’de öldürüldüğünü bildirir.", {"retainReport": true}],
  ],
  mentions: ["luan", "arathelle", "pelivar", "ellorien"],
};
