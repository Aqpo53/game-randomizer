// Gemeinsame Rarität-Definition für Dead by Daylight (Perks, Items, Add-ons, Offerings).
// Reihenfolge = Rarität-Rang, niedrig zu hoch.
const DBD_RARITY = {
  common: { label: 'Common', color: '#a9744f' },
  uncommon: { label: 'Uncommon', color: '#d4af37' },
  rare: { label: 'Rare', color: '#4caf50' },
  veryRare: { label: 'Very Rare', color: '#9c4fd6' },
  ultraRare: { label: 'Ultra Rare', color: '#e5533d' },
};

const DBD_RARITY_ORDER = ['common', 'uncommon', 'rare', 'veryRare', 'ultraRare'];

function rarityBadge(rarityKey) {
  const info = DBD_RARITY[rarityKey] || DBD_RARITY.common;
  const badge = document.createElement('span');
  badge.className = 'rarity-badge';
  badge.textContent = info.label;
  badge.style.setProperty('--rarity-color', info.color);
  return badge;
}
