const travelers = ['morgase', 'lini-eltring', 'tallanvor', 'basel-gill', 'breane-taborwin', 'lamgwin'];

export default {
  title: 'Parlayan Közler',
  place: 'caemlynThroneRoom',
  summary: 'Davram Bashere Caemlyn sarayında Rand’la görüşür. Morgase ve yanındakiler Altara’da Cormaed’e doğru ilerler.',
  facts: {
    rand: {
      bio: 'Tam al’Thor’un büyüttüğü Yenidendoğan Ejder, Shaiel ile Janduin’in oğludur. Saidin’i yönlendirir. Kurtlar ona Gölgekatili der, Aieller onu Şafakla Gelen ve Car’a’carn olarak tanır. Coine onun Deniz Halkı’nın beklediği Coramoor olduğunu düşünür. Andor tahtını Elayne için elinde tutar.',
    },
    asmodean: {
      bio: 'Efsaneler Çağı’nda Joar Addam Nessosin adıyla bilinen âşık ve Terkedilmiş. Jasin Natael adıyla dolaşmış, Rand’a saidin’i kullanmayı öğretmiştir. Caemlyn sarayında ölür. Ölümüne kimin yol açtığı bilinmiyor.',
    },
    'davram-bashere': {
      bio: 'Saldaea ordusunun başkomutanı ve Bashere, Tyr ve Sidona Lordu. Kraliçe Tenobia’nın amcası ve Faile’in babası. Tenobia’nın buyruğuyla Mazrim Taim’i arar ve Rand’a askerî destek teklif eder.',
    },
  },
  locations: [
    ...['rand', 'davram-bashere', 'enaila'].map(id => [id, 'caemlynThroneRoom']),
    ...['mat', 'aviendha', 'asmodean'].map(id => [id, 'caemlynPalaceGarden']),
    ['asmodean', 'caemlynPalaceCorridors'],
    ...travelers.map(id => [id, 'seharCormaedRoad', 'approximate']),
  ],
  mentions: [
    'bael', 'sulin', 'rahvin', 'elayne', 'tenobia', 'saldaea-false-dragon',
    'sammael', 'lanfear', 'gareth-bryne',
  ],
};
