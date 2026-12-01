export default {
  title: "Akşam Yıldızı",
  place: "nsChachinSilverPenny",
  summary: "İki kadın Akşam Yıldızı Hanı’nda buluşur. Ines’in sarayda olduğu Siuan’ın aktarımıdır.",
  facts: {
    "ailene-tolvina": {"bio": "Chachin’deki Akşam Yıldızı Hanı’nın işletmecisi.", "name": "Ailene Tolvina", "aliases": ["Ailene"]},
    "ines-demain": {"bio": "Chachin’de Aesdaishar Sarayı’nda kaldığı bildirilen soylu ve Rahien’in annesi.", "name": "Ines Demain", "aliases": ["Ines"]},
    "rahien": {"bio": "Ines Demain’in küçük oğlu. Doğumuna ilişkin bilgi Moiraine ile Siuan’ın arayışında önem kazanır.", "name": "Rahien Demain", "aliases": ["Rahien"]},
  },
  locations: [
    ["moiraine", "nsChachinSilverPenny", "confirmed"],
    ["moiraine", "nsEveningStar", "confirmed"],
    ["siuan", "nsEveningStar", "confirmed"],
    ["ailene-tolvina", "nsEveningStar", "confirmed"],
    ["ines-demain", "nsChachinPalace", "reported", "Siuan, Ines’in Aesdaishar Sarayı’nda kaldığını bildirir."],
    ["rahien", "nsChachinPalace", "reported", "Siuan, Ines’in sarayda olduğunu ve bebeğinin adının Rahien olduğunu söyler."],
  ],
  mentions: ["ines-demain", "rahien"],
};
