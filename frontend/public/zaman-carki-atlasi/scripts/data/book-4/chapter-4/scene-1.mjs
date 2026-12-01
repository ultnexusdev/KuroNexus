export default {
  title: 'İpler',
  place: 'stoneThomRoom',
  summary: 'Mat, Tear Taşı’nda Thom’un odasına gider.',
  facts: {
    carleon: { name: 'Yüksek Lord Carleon', aliases: ['Carleon'], bio: 'Tear’ın Yüksek Lordlarından biri ve Thom’un Rand’a tehdit olarak gördüğü soylulardan.' },
    tedosian: { name: 'Yüksek Lord Tedosian', aliases: ['Tedosian'], bio: 'Tear’ın Yüksek Lordlarından biri ve Alteima’nın eşi.' },
    alteima: { name: 'Leydi Alteima', aliases: ['Alteima'], bio: 'Tearlı bir soylu ve Yüksek Lord Tedosian’ın eşi.' },
    thom: { bio: 'Gezgin bir âşık ve Haneler Oyunu’nda deneyimli eski bir saray ozanı. Morgase Trakand’ın çevresindeki soyluları tanır.' },
  },
  locations: ['mat', 'thom'].map(id => [id, 'stoneThomRoom']),
  mentions: ['carleon', 'tedosian', 'alteima', 'rand', 'perrin', 'owyn'],
};
