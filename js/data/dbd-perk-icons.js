// Eigene, einfache Kategorie-Icons für Perks (keine Reproduktion der
// urheberrechtlich geschützten Original-Icons aus dem Spiel). Jede Kategorie
// bekommt ein generisches Symbol; die Zuordnung passiert automatisch anhand
// von Schlüsselwörtern im Perk-Namen/der Beschreibung.
const DBD_PERK_ICONS = {
  hex: '<svg viewBox="0 0 24 24"><path d="M12 2c2 4-2 5-2 8a2 2 0 004 0c0-1-1-2-1-3 2 1 4 4 4 7a6 6 0 11-12 0c0-5 4-8 7-12z" fill="currentColor"/></svg>',
  terror: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/></svg>',
  heal: '<svg viewBox="0 0 24 24"><path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7V3z" fill="currentColor"/></svg>',
  aura: '<svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
  speed: '<svg viewBox="0 0 24 24"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" fill="currentColor"/></svg>',
  skillcheck: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>',
  loot: '<svg viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 9c0-3 2-5 5-5h8c3 0 5 2 5 5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="12" width="4" height="4" fill="currentColor"/></svg>',
  endgame: '<svg viewBox="0 0 24 24"><path d="M9 3H4v18h5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 8l5 4-5 4M18 12H9" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  control: '<svg viewBox="0 0 24 24"><rect x="3" y="10" width="18" height="8" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  utility: '<svg viewBox="0 0 24 24"><path d="M12 8a4 4 0 100 8 4 4 0 000-8zm9 4a9 9 0 00-.2-1.9l2-1.6-2-3.4-2.4 1a9 9 0 00-3.3-1.9L14.6 2H9.4l-.5 2.2a9 9 0 00-3.3 1.9l-2.4-1-2 3.4 2 1.6A9 9 0 003 12c0 .6.1 1.3.2 1.9l-2 1.6 2 3.4 2.4-1c1 .9 2.1 1.5 3.3 1.9l.5 2.2h5.2l.5-2.2a9 9 0 003.3-1.9l2.4 1 2-3.4-2-1.6c.1-.6.2-1.3.2-1.9z" fill="currentColor"/></svg>',
};

function categorizePerk(perk) {
  if (/^Hex:/.test(perk.name)) return 'hex';
  const d = perk.description;
  if (/Terrorradius/.test(d)) return 'terror';
  if (/Heil/.test(d)) return 'heal';
  if (/Aura/.test(d)) return 'aura';
  if (/Tempo|Geschwindigkeit|schneller|Sprint/.test(d)) return 'speed';
  if (/Skill-Check/.test(d)) return 'skillcheck';
  if (/Truhe|Beute|Gegenstand|Ladung/.test(d)) return 'loot';
  if (/Tor|Ausgang|Luke/.test(d)) return 'endgame';
  if (/Falle|blockiert|Palette|Fenster/.test(d)) return 'control';
  return 'utility';
}

function perkIconSvg(perk) {
  return DBD_PERK_ICONS[categorizePerk(perk)];
}

function createPerkTile(perk) {
  const tile = document.createElement('div');
  tile.className = 'perk-tile';
  tile.tabIndex = 0;

  if (perk.rarity && DBD_RARITY[perk.rarity]) {
    tile.style.setProperty('--rarity-color', DBD_RARITY[perk.rarity].color);
    tile.classList.add('has-rarity');
  }

  const icon = document.createElement('div');
  icon.className = 'perk-tile-icon';
  icon.innerHTML = perkIconSvg(perk);

  const label = document.createElement('div');
  label.className = 'perk-tile-name';
  label.textContent = perk.name;

  const tooltip = document.createElement('div');
  tooltip.className = 'perk-tile-tooltip';
  tooltip.textContent = perk.rarity && DBD_RARITY[perk.rarity]
    ? `${perk.description} (${DBD_RARITY[perk.rarity].label})`
    : perk.description;

  tile.appendChild(icon);
  tile.appendChild(label);
  tile.appendChild(tooltip);
  return tile;
}
