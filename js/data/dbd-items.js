// Allgemeine Survivor-Item-Typen mit generischen Add-on-Pools + Rarität.
// Add-on-Namen sind bewusst generisch/eigen formuliert (kein 1:1-Abgleich mit
// den exakten offiziellen Add-on-Namen), da Killer-Power-Add-ons und die volle
// Item-spezifische Add-on-Liste laut Scoping-Entscheidung nicht abgedeckt werden.
const DBD_ITEMS = [
  {
    name: 'Erste-Hilfe-Kasten',
    addons: [
      { name: 'Mullbinde', rarity: 'common' },
      { name: 'Nähset', rarity: 'common' },
      { name: 'Antiseptik-Spray', rarity: 'uncommon' },
      { name: 'Blutgerinnungsmittel', rarity: 'rare' },
      { name: 'Zusatz-Ladung', rarity: 'rare' },
      { name: 'Effizienz-Riemen', rarity: 'veryRare' },
      { name: 'Notfall-Spritze', rarity: 'veryRare' },
      { name: 'Wunder-Balsam', rarity: 'ultraRare' },
    ],
  },
  {
    name: 'Werkzeugkasten',
    addons: [
      { name: 'Schmieröl', rarity: 'common' },
      { name: 'Ersatzteile', rarity: 'common' },
      { name: 'Stahlwolle', rarity: 'uncommon' },
      { name: 'Verlängerungskabel', rarity: 'rare' },
      { name: 'Vollgas-Additiv', rarity: 'rare' },
      { name: 'Präzisionsschraubenzieher', rarity: 'veryRare' },
      { name: 'Turbo-Motoröl', rarity: 'veryRare' },
      { name: 'Overclock-Chip', rarity: 'ultraRare' },
    ],
  },
  {
    name: 'Taschenlampe',
    addons: [
      { name: 'Neue Batterien', rarity: 'common' },
      { name: 'Reflektorfolie', rarity: 'common' },
      { name: 'Fokussierlinse', rarity: 'uncommon' },
      { name: 'UV-Filter', rarity: 'rare' },
      { name: 'Hochleistungsbirne', rarity: 'rare' },
      { name: 'Fiebertraum-Linse', rarity: 'veryRare' },
      { name: 'Blendkondensator', rarity: 'veryRare' },
      { name: 'Sonnenkern-Fassung', rarity: 'ultraRare' },
    ],
  },
  {
    name: 'Schlüssel',
    addons: [
      { name: 'Rostiger Anhänger', rarity: 'common' },
      { name: 'Schlüsselring', rarity: 'common' },
      { name: 'Poliertes Metall', rarity: 'uncommon' },
      { name: 'Gravierte Initialen', rarity: 'rare' },
      { name: 'Skeleton-Bart', rarity: 'rare' },
      { name: 'Verzauberter Griff', rarity: 'veryRare' },
      { name: 'Dimensions-Splitter', rarity: 'veryRare' },
      { name: 'Kern eines Alptraums', rarity: 'ultraRare' },
    ],
  },
  {
    name: 'Karte',
    addons: [
      { name: 'Zerknitterte Ecke', rarity: 'common' },
      { name: 'Wasserfleck', rarity: 'common' },
      { name: 'Rotstift-Notizen', rarity: 'uncommon' },
      { name: 'Kompassnadel', rarity: 'rare' },
      { name: 'Detaillierte Vermessung', rarity: 'rare' },
      { name: 'Retter-Symbole', rarity: 'veryRare' },
      { name: 'Geisterhafte Markierungen', rarity: 'veryRare' },
      { name: 'Allwissende Tinte', rarity: 'ultraRare' },
    ],
  },
];
