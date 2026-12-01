const embassy = ['gawyn', 'coiren', 'katerine', 'erian', 'nesune', 'galina', 'sevanna', 'therava'];
const andorParty = ['morgase', 'tallanvor', 'basel-gill', 'lamgwin', 'lini-eltring', 'breane-taborwin'];

export default {
  title: 'İlk Mesaj',
  place: 'shayolGhul',
  summary: 'Önsöz, Shayol Ghul, Salidar, Emond Meydanı, Cairhien yolu ve Amador’daki ayrı sahneleri bir araya getirir.',
  facts: {
    'shaidar-haran': {
      name: 'Shaidar Haran', aliases: ['Karanlığın Eli'],
      bio: 'Adı Kadim Lisan’da Karanlığın Eli anlamına gelen, Terkedilmişler üzerinde yetkisi olan sıra dışı bir Myrddraal.',
    },
    moghedien: {
      aliases: ['Gyldin', 'Marigan'],
      bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Tanchico’da Gyldin, Salidar’da Marigan adını kullanır. Nynaeve ve Elayne’in gözetimindedir.',
    },
    'tiana-noselle': { name: 'Tiana Noselle', aliases: ['Tiana'], bio: 'Gri Ajah’a mensup, Salidar’da Acemiler Hanımı olan bir Aes Sedai.' },
    'janya-frende': { name: 'Janya Frende', aliases: ['Janya'], bio: 'Salidar’a katılan Kahverengi Ajah Aes Sedailerinden biri.' },
    elayne: {
      bio: 'Kraliçe Morgase’ın kızı, Andor tahtının veliahtı ve Beyaz Kule’de bir Kabuledilmiş. Ter’angreal yapabilir. Birgitte onun Muhafızıdır.',
    },
    coiren: { name: 'Coiren', bio: 'Elaida’nın Cairhien’e gönderdiği Beyaz Kule heyetinin başındaki Gri Ajah mensubu.' },
    katerine: { name: 'Katerine Alruddin', aliases: ['Katerine'], bio: 'Kızıl Ajah mensubu bir Aes Sedai ve gizli bir Kara Ajah üyesi. Beyaz Kule’nin Cairhien heyetindedir.' },
    erian: { name: 'Erian', bio: 'Elaida’nın Cairhien’e gönderdiği Beyaz Kule heyetinde yer alan bir Aes Sedai.' },
    nesune: { name: 'Nesune', bio: 'Elaida’nın Cairhien’e gönderdiği Beyaz Kule heyetinde yer alan bir Aes Sedai.' },
    galina: { name: 'Galina', bio: 'Kızıl Ajah’ın başındaki Aes Sedai ve gizli bir Kara Ajah üyesi. Beyaz Kule’nin Cairhien heyetindedir.' },
    sevanna: {
      bio: 'Suladric’in dul eşi ve Comarda Mezrası’nın eski çatıhanımı. Shaidolar arasında Bilge olarak kabul edilir ve klan adına söz sahibidir.',
    },
    therava: { name: 'Therava', bio: 'Shaido Aiellerinden bir Bilge. Sevanna’nın çevresindeki önde gelen Bilgelerden biri.' },
    paitr: { name: 'Paitr Conel', aliases: ['Paitr'], bio: 'Market Sheranlı bir Karanlıkdostu. Amador’da Morgase’ın karşısına Andorlu bir destekçi olarak çıkar.' },
    balwer: { name: 'Balwer', bio: 'Pedron Niall’ın sekreteri ve haber ağının yöneticisi.' },
    mesaana: { name: 'Mesaana', bio: 'Efsaneler Çağı’ndan bir Terkedilmiş. Collam Daan’da istediği araştırma görevini alamamış eski bir öğretmen.' },
    osangar: { name: 'Osan’gar', bio: 'Gölge’nin hizmetine yeni bir bedenle dönen biri. Önceki yaşamında Trollocların yaratılmasına katkıda bulunduğunu hatırlıyor.' },
    arangar: { name: 'Aran’gar', bio: 'Gölge’nin hizmetine yeni bir bedenle dönen ve önceki kimliği henüz açıklanmamış biri.' },
  },
  redirects: { marigan: 'moghedien' },
  locations: [
    ...['demandred', 'shaidar-haran'].map(id => [id, 'shayolGhul']),
    ...['nynaeve', 'moghedien', 'siuan', 'leane'].map(id => [id, 'salidarPrivateRoom']),
    ...['birgitte', 'gareth-bryne', 'anaiya', 'janya-frende'].map(id => [id, 'salidar']),
    ...['elayne', 'min'].map(id => [id, 'salidarGrove']),
    ...['faile', 'perrin', 'tam', 'aram', 'cenn', 'daise'].map(id => [id, 'emondAybaraManor']),
    ...embassy.map(id => [id, 'cairhienEmbassyCamp', 'approximate']),
    ...[...andorParty, 'ailron', 'pedron-niall', 'paitr'].map(id => [id, 'serandaPalace']),
    ...['pedron-niall', 'balwer', 'jaichim-carridin'].map(id => [id, 'fortressOfLight']),
    ...['mesaana', 'semirhage', 'demandred', 'graendal'].map(id => [id, 'forsakenMeetingUnknown']),
    ...['osangar', 'arangar', 'shaidar-haran'].map(id => [id, 'shayolGhulVicinity', 'approximate']),
  ],
  mentions: [
    'dark', 'rahvin', 'lanfear', 'asmodean', 'rand', 'moiraine', 'sheriam', 'tiana-noselle', 'elaida',
    'haral', 'dav', 'ewin', 'loial', 'abell', 'eamon-valda', 'egwene', 'verin', 'masema', 'dyelin',
    'logain', 'galad', 'guaire', 'artur', 'lews-therin', 'sammael',
  ],
};
