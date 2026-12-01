export default {
  title: 'Jarra',
  place: 'jarraInn',
  summary: 'Jarra’da Simion yolculara yakın zamanda köyden geçen biri hakkında bilgi verir.',
  facts: {
    simion: { name: 'Simion', bio: 'Ghealdan’ın Jarra köyündeki hanın görevlilerinden ve Noam’ın kardeşi.' },
    noam: { name: 'Noam', bio: 'Simion’un kardeşi. Sarı gözleri ve kurda özgü davranışlarıyla dikkat çeker.' },
    harod: { name: 'Harod', aliases: ['Efendi Harod'], bio: 'Jarra’daki Harilin’in Sıçrayışı Hanı’nın işletmecisi.' },
    nico: { name: 'Nico', bio: 'Harilin’in Sıçrayışı Hanı’nda çalışan bir seyis.' },
    patrim: { name: 'Patrim', bio: 'Harilin’in Sıçrayışı Hanı’nda çalışan bir seyis.' },
    jorath: { name: 'Jorath', aliases: ['Dul Jorath'], bio: 'Jarra köyünden, Banas’ın eşi.' },
    banas: { name: 'Banas', bio: 'Jarra köyünden, Jorath’ın eşi.' },
    rilith: { name: 'Rilith', bio: 'Jarra’daki dokumacının kızı ve demirci Jon’un eşi.' },
    'jon-jarra': { name: 'Jon', aliases: ['Jarra’daki demirci'], bio: 'Jarra köyünün demircisi ve Rilith’in eşi.' },
    roon: { name: 'Roon Ana', aliases: ['Roon', 'Mother Roon'], bio: 'Jarra köyünde şifacılık yapan kadın.' },
  },
  locations: [
    ...['lan', 'loial', 'harod', 'nico', 'patrim'].map(id => [id, 'jarraInn']),
    ...['perrin', 'moiraine', 'simion', 'noam'].map(id => [id, 'jarraStable']),
    ['rand', 'jarra', 'reported', 'Simion, Rand’ın bir gün önce Jarra’da bulunduğunu anlatıyor.', { retainReport: true }],
    ['rand', 'eastOfJarra', 'reported', 'Simion, Rand’ın gece köyden ayrılıp doğuya gittiğini söylüyor.', { retainReport: true }],
  ],
  mentions: ['artur', 'jorath', 'banas', 'rilith', 'jon-jarra', 'roon'],
};
