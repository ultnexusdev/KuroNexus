export default {
  title: "Bir Pazarlık",
  place: "caemlynElayneRooms",
  summary: "Elayne saraydaki odalarında Deniz Halkı heyetiyle görüşür. Illian varışı henüz doğrulanmaz.",
  facts: {
    "chanelle": {
      "name": "Chanelle din Seran Beyaz Köpekbalığı",
      "bio": "Elayne’le yapılan anlaşma uyarınca Caemlyn’de kalan Rüzgârbulanlara önderlik eden Deniz Halkı mensubu.",
      "aliases": [
        "Chanelle",
        "Chanelle din Seran"
      ]
    },
    "shielyn": {
      "name": "Shielyn din Sabura Gece Suları",
      "bio": "Zaida’nın Rüzgârbulanı ve Deniz Halkı’nın Caemlyn heyetinin üyesi.",
      "aliases": [
        "Shielyn",
        "Shielyn din Sabura"
      ]
    },
    "nesta": {
      "bio": "Deniz Halkı’nın eski Gemiler Hanımı, Atha’an Miere’nin başı. Ölümü Caemlyn’deki heyetçe öğrenilir."
    }
  },
  locations: [
    ["elayne", "caemlynElayneRooms"],
    ["aviendha", "caemlynElayneRooms"],
    ["birgitte", "caemlynElayneRooms"],
    ["zaida-din-parede", "caemlynElayneRooms"],
    ["chanelle", "caemlynElayneRooms"],
    ["shielyn", "caemlynElayneRooms"],
    ["darlin", "stoneOfTear", "reported", "Birgitte, tüccarların Darlin ve Tear Taşı hakkındaki haberini aktarır.", {"retainReport": true}],
  ],
  mentions: ["nesta", "merilille", "talaan", "gawyn", "galad"],
};
