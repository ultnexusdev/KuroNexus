export default {
  title: 'İlk Kıvılcımlar Düşüyor',
  place: 'amyrlinStudy',
  summary: 'Elaida’nın danışma meclisi Beyaz Kule’de, dört Terkedilmiş ise Caemlyn’de toplanır.',
  facts: {
    elaida: {
      name: 'Elaida do Avriny a’Roihan',
      aliases: ['Elaida', 'Elaida Sedai', 'Amyrlin', 'Amyrlin Makamı', 'Tar Valon’un Alevi'],
    },
    joline: { name: 'Joline', aliases: ['Joline Sedai'], bio: 'Yeşil Ajah mensubu bir Aes Sedai ve Elaida’nın danışma meclisinin üyelerinden biri.' },
    teslyn: { name: 'Teslyn', aliases: ['Teslyn Sedai'], bio: 'Kırmızı Ajah mensubu bir Aes Sedai ve Elaida’nın danışma meclisinin üyelerinden biri.' },
    javindhra: { name: 'Javindhra', aliases: ['Javindhra Sedai'], bio: 'Kırmızı Ajah mensubu bir Aes Sedai ve Elaida’nın danışma meclisinin üyelerinden biri.' },
    silviana: { name: 'Silviana', aliases: ['Silviana Sedai'], bio: 'Beyaz Kule’nin yeni Çömezler Sorumlusu.' },
  },
  locations: [
    ...['elaida', 'alviarin', 'danelle', 'joline', 'teslyn', 'javindhra', 'peddler'].map(id => [id, 'amyrlinStudy']),
    ...['rahvin', 'lanfear', 'sammael', 'graendal'].map(id => [id, 'caemlynPalace']),
    ['saldaea-false-dragon', 'taimEscaped', 'reported', 'Beyaz Kule’de kaçtığı konuşulur. Daha sonra nereye gittiği bilinmiyor.', { retainReport: true }],
  ],
  mentions: [
    'davram-bashere', 'tenobia', 'saldaea-false-dragon', 'pedron-niall', 'amathera', 'elayne', 'galad',
    'morgase', 'gaebril', 'gawyn', 'siuan', 'rand', 'bonwhin', 'silviana', 'asmodean', 'demandred', 'ishamael', 'moghedien',
  ],
};
