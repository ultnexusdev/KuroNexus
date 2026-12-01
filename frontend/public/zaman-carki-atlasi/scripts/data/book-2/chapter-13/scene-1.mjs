const travelers = ['rand', 'loial', 'hurin'];

export default {
  title: 'Taştan Taşa',
  place: 'mirrorTrail',
  summary: 'Rand, Loial ve Hurin, oyma taşın yanında tanıdıkları dünyaya benzeyen başka bir yerde uyanıyor.',
  facts: {
    melia: { name: 'Melia', bio: 'Shienarlı iz sürücü Hurin’in eşi.' },
  },
  locations: travelers.map(id => [id, 'mirrorTrail']),
  mentions: ['melia', 'ingtar', 'artur'],
};
