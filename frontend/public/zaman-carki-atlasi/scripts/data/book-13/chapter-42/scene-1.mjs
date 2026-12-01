export default {
  title: "Kandan Daha Güçlü",
  place: "towerEgweneQuarters",
  summary: "Lan Silverwall Kaleleri’ndedir. Beyaz Kule’deki kimlik açıklaması ayrı sahnedir.",
  facts: {
    "kaisel": {"bio": "Kandor prensi ve Kraliçe Ethenielle’in torunu. Silverwall Kaleleri’nde Lan’a katılır.", "name": "Kaisel Noramaga", "aliases": ["Kaisel"]},
    "kendral": {"bio": "Silverwall Kaleleri’nde Lan’ın ordusuna katılan Arafel prensi.", "name": "Prens Kendral", "aliases": ["Kendral"]},
    "mesaana": {"bio": "Efsaneler Çağı’ndan bir Terkedilmiş. Beyaz Kule’ye Danelle kimliğiyle sızmıştır. Egwene ile Tel’aran’rhiod’daki çatışmanın ardından zihinsel yetilerini yitirir.", "aliases": ["Danelle", "Danelle Sedai"]},
  },
  redirects: {"danelle": "mesaana"},
  locations: [
    ["egwene", "towerEgweneQuarters", "confirmed"],
    ["gawyn", "towerEgweneQuarters", "confirmed"],
    ["silviana", "towerEgweneQuarters", "confirmed"],
    ["lan", "silverwallKeeps", "confirmed"],
    ["andere", "silverwallKeeps", "confirmed"],
    ["kaisel", "silverwallKeeps", "confirmed"],
    ["kendral", "silverwallKeeps", "confirmed"],
    ["mesaana", "tarValon", "reported", "Egwene ve Silviana, zihni zarar gören kişinin Beyaz Kule’deki Danelle olduğunu açıklar."],
  ],
  mentions: ["mesaana", "nynaeve"],
};
