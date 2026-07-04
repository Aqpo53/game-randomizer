// Zufalls-Challenge-Vorlagen. "type" bestimmt, welcher Platzhalter mit echten
// Daten befüllt wird (rarity/killer/item). Ohne "type" ist die Challenge rein statisch.
const DBD_CHALLENGES = [
  { template: 'Gewinne eine Runde, ohne ein Perk zu benutzen, das Auren zeigt.' },
  { template: 'Spiele als Survivor, bis der erste Generator fertig ist, ohne zu rennen.' },
  { template: 'Heile in dieser Runde niemanden außer dir selbst.' },
  { template: 'Betrete das Trial ohne mitgebrachtes Item.' },
  { template: 'Vervollständige mindestens 2 Generatoren, bevor du zum ersten Mal getroffen wirst.' },
  { template: 'Als Killer: Hänge jeden Überlebenden mindestens einmal auf.' },
  { template: 'Als Killer: Benutze in dieser Runde keinen einzigen Hex-Perk.' },
  { template: 'Rette einen Mitspieler vom Haken, sobald es halbwegs sicher möglich ist.' },
  { template: 'Spiele diese Runde ohne Perks, die Schmerzensschreie unterdrücken.' },
  { template: 'Versuche, dich in den ersten 60 Sekunden komplett zu verstecken.' },
  { template: 'Spiele eine Runde nur mit Perks der Rarität {rarity}.', type: 'rarity' },
  { template: 'Spiele 3 Runden als Killer ausschließlich mit {killer}.', type: 'killer' },
  { template: 'Überlebe als Survivor eine Runde gegen {killer}, ohne aufgehängt zu werden.', type: 'killer' },
  { template: 'Bringe nur ein {item} ohne Add-ons mit in die nächste Runde.', type: 'item' },
];
