export default {
  title: 'Son Köy',
  place: 'caemlynApproach',
  summary: 'Carysford’u geçen Rand ve Mat, Almen Bunt’un arabasına biniyor. Sabah Caemlyn’e varıyorlar.',
  facts: {
    'almen-bunt': { name: 'Almen Bunt', aliases: ['Bunt'], bio: 'Caemlyn çevresinden, Andor kraliyet ailesinin geçmişini bilen bir çiftçi.' },
    'raimun-holdwin': { name: 'Raimun Holdwin', aliases: ['Holdwin'], bio: 'Caemlyn öncesindeki son köyde bulunan Goose and Crown Hanı’nın sahibi.' },
    morgase: { bio: 'Andor’un Kraliçesi ve Elayne ile Gawyn Trakand’ın annesi.' },
    elaida: { name: 'Elaida', bio: 'Andor Kraliçesi Morgase’ın Aes Sedai danışmanı.' },
    elayne: { name: 'Elayne', aliases: ['Andor’un veliahtı'], bio: 'Kraliçe Morgase’ın kızı ve Andor tahtının veliahtı.' },
    gawyn: { name: 'Gawyn', bio: 'Kraliçe Morgase’ın oğlu ve Elayne’in kardeşi.' },
    tigraine: { name: 'Tigraine', kind: 'history', bio: 'Andor tahtının eski veliahtı. Kayboluşunun ardından veraset çekişmesi yaşanmıştır.' },
    luc: { name: 'Luc', kind: 'history', bio: 'Tigraine’in kardeşi ve eski Andor kraliyet ailesinden bir soylu.' },
    taringail: { name: 'Taringail Damodred', aliases: ['Taringail'], kind: 'history', bio: 'Damodred Hanesi’nden, Morgase’ın merhum eşi.' },
  },
  locations: [
    ['rand', 'caemlynApproach'], ['mat', 'caemlynApproach'], ['almen-bunt', 'caemlynApproach'],
    ['raimun-holdwin', 'lastVillage', 'approximate']
  ],
  mentions: ['morgase', 'elaida', 'elayne', 'gawyn', 'tigraine', 'luc', 'taringail', 'logain'],
};
