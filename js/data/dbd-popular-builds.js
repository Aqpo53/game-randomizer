// Kleine, von Hand kuratierte Auswahl bekannter/beliebter Community-Build-Ideen.
// Hinweis: Dies ist KEINE live aus dem Internet geladene Liste (eine statische
// Seite ohne Backend kann keine Drittseiten zuverlässig/rechtlich sauber live
// abfragen) - stattdessen eine handgepflegte Referenz, die sich hier jederzeit
// erweitern lässt. Perk-Namen müssen exakt zu dbd-survivor-perks.js /
// dbd-killer-perks.js passen.
const DBD_POPULAR_BUILDS = [
  {
    id: 'pop-survivor-loop',
    name: 'Loop-Meister',
    role: 'survivor',
    description: 'Viel Sicht auf Fenster/Paletten und Lauftempo für starke Chases am Loop.',
    perks: ['Windows of Opportunity', 'Lithe', 'Balanced Landing', 'Iron Will'],
  },
  {
    id: 'pop-survivor-support',
    name: 'Altruist / Support',
    role: 'survivor',
    description: 'Fokus auf Heilen und sichere Rettungen für die ganze Gruppe.',
    perks: ["We'll Make It", 'Botany Knowledge', 'Borrowed Time', 'Kindred'],
  },
  {
    id: 'pop-survivor-solo',
    name: 'Solo-Queue Info',
    role: 'survivor',
    description: 'Viel Information über Generatoren und Mitspieler, gut wenn man solo spielt.',
    perks: ['Deja Vu', 'Windows of Opportunity', 'Bond', 'Adrenaline'],
  },
  {
    id: 'pop-survivor-antitunnel',
    name: 'Anti-Tunnel',
    role: 'survivor',
    description: 'Schutz gegen frühes Verfolgen direkt nach einer Rettung.',
    perks: ['Decisive Strike', 'Off the Record', 'Borrowed Time', 'Unbreakable'],
  },
  {
    id: 'pop-survivor-stealth',
    name: 'Stealth-Build',
    role: 'survivor',
    description: 'Unauffällig bleiben und dem Killer möglichst aus dem Weg gehen.',
    perks: ['Iron Will', 'Distortion', 'Calm Spirit', 'Quick & Quiet'],
  },
  {
    id: 'pop-survivor-genrush',
    name: 'Gen-Rush',
    role: 'survivor',
    description: 'Generatoren so schnell wie möglich fertigstellen.',
    perks: ['Prove Thyself', 'Stake Out', 'Deja Vu', 'Resilience'],
  },
  {
    id: 'pop-killer-slowdown',
    name: 'Slowdown-Klassiker',
    role: 'killer',
    description: 'Verlangsamt den Baufortschritt der Generatoren spürbar.',
    perks: ['Hex: Ruin', 'Pop Goes the Weasel', 'Corrupt Intervention', 'BBQ & Chili'],
  },
  {
    id: 'pop-killer-info',
    name: 'Info-Build',
    role: 'killer',
    description: 'Viel Überblick darüber, wo sich Überlebende gerade aufhalten.',
    perks: ['BBQ & Chili', 'Bitter Murmur', 'Discordance', 'Nowhere to Hide'],
  },
  {
    id: 'pop-killer-antiloop',
    name: 'Anti-Loop',
    role: 'killer',
    description: 'Reduziert den Vorteil, den Überlebende durch Paletten gewinnen.',
    perks: ['Enduring', 'Brutal Strength', 'Spirit Fury', 'Save the Best for Last'],
  },
  {
    id: 'pop-killer-hex',
    name: 'Hex-Build',
    role: 'killer',
    description: 'Setzt auf mehrere Hex-Totems gleichzeitig für starke Zusatzeffekte.',
    perks: ['Hex: Ruin', 'Hex: Undying', 'Hex: Devour Hope', 'Hex: Retribution'],
  },
  {
    id: 'pop-killer-endgame',
    name: 'Endgame-Build',
    role: 'killer',
    description: 'Wird stärker, je näher das Trial dem Ende kommt.',
    perks: ['No Way Out', 'Blood Warden', 'Terminus', 'Rancor'],
  },
  {
    id: 'pop-killer-genkick',
    name: 'Gen-Kick-Build',
    role: 'killer',
    description: 'Bestraft Überlebende dafür, getretene Generatoren zu ignorieren.',
    perks: ['Pop Goes the Weasel', 'Call of Brine', 'Overcharge', 'Eruption'],
  },
];
