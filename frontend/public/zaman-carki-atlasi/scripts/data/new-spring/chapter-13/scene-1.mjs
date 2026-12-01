export default {
  title: "Şehirdeki İş",
  place: "nsDormaileBank",
  summary: "Bankacı Gorthanes’in adını verir. Gorthanes bu sahnede fiziksel olarak görülmez.",
  facts: {
    "ilain-dormaile": {"bio": "Tar Valon’da Moiraine’in işlerini yürüttüğü bankacı.", "name": "Ilain Dormaile", "aliases": ["Dormaile"]},
    "tamore-alkohima": {"bio": "Tar Valon’da Moiraine ve Siuan’ın ziyaret ettiği terzi.", "name": "Tamore Alkohima", "aliases": ["Tamore"]},
    "ries-gorthanes": {"bio": "Dormaile’in, Moiraine hakkında bilgi istediğini bildirdiği Cairhienli.", "name": "Ries Gorthanes", "aliases": ["Gorthanes"]},
  },
  locations: [
    ["moiraine", "nsDormaileBank", "confirmed"],
    ["ilain-dormaile", "nsDormaileBank", "confirmed"],
    ["moiraine", "nsTamoreShop", "confirmed"],
    ["siuan", "nsTamoreShop", "confirmed"],
    ["tamore-alkohima", "nsTamoreShop", "confirmed"],
  ],
  mentions: ["ries-gorthanes"],
};
