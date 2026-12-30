export interface ExternalToolLink {
  name: string;
  url: string;
  tag: string;
  desc: string;
  accent?: 'cyan' | 'emerald' | 'amber' | 'red' | 'gold';
}

export const SECTION_EXTERNAL_TOOLS: Record<string, ExternalToolLink[]> = {
  debuter: [
    {
      name: 'Location Finder',
      url: 'https://citizen-starter-guide.com/star-citizen-location-finder/',
      tag: 'CARTE 3 SYSTÈMES',
      desc: 'Trouver les boutiques, cliniques et points d’intérêt (Stanton, Pyro, Nyx).',
      accent: 'cyan',
    },
    {
      name: 'Cornerstone Finder',
      url: 'https://finder.cstone.space/',
      tag: 'ÉQUIPEMENT',
      desc: 'Savoir exactement où acheter une armure, une arme ou un boîtier mobiGlas.',
      accent: 'amber',
    },
    {
      name: 'VerseGuide',
      url: 'https://verseguide.com/',
      tag: 'NAVIGATION',
      desc: 'Fiches planètes, lunes, stations et repères visuels.',
      accent: 'cyan',
    },
  ],
  univers: [
    {
      name: 'VerseGuide',
      url: 'https://verseguide.com/',
      tag: 'STANTON & PYRO',
      desc: 'Exploration détaillée des planètes, lunes et points de Lagrange.',
      accent: 'cyan',
    },
    {
      name: 'Location Finder',
      url: 'https://citizen-starter-guide.com/star-citizen-location-finder/',
      tag: 'INCL. NYX I',
      desc: 'Carte interactive et services disponibles par station.',
      accent: 'amber',
    },
  ],
  'survie-loi': [
    {
      name: 'Cornerstone Finder',
      url: 'https://finder.cstone.space/',
      tag: 'MÉDICAL & ARMURES',
      desc: 'Localiser MedGun, MedPens et combinaisons environnementales.',
      accent: 'emerald',
    },
    {
      name: 'RSI Known Issues',
      url: 'https://support.robertsspaceindustries.com/hc/en-us/sections/360002667153-Known-Issues',
      tag: 'OFFICIEL CIG',
      desc: 'Vérifier les bugs actifs liés aux cliniques, prisons ou RRR.',
      accent: 'red',
    },
  ],
  vaisseaux: [
    {
      name: 'Erkul Calculator',
      url: 'https://erkul.games/calculator',
      tag: 'LOADOUT & DPS',
      desc: 'Tester tes composants et obtenir la liste d’achat exacte en jeu.',
      accent: 'cyan',
    },
    {
      name: 'SPViewer',
      url: 'https://www.spviewer.eu/',
      tag: 'COMPARATEUR',
      desc: 'Comparer les performances de vol, signatures et réservoirs.',
      accent: 'amber',
    },
    {
      name: 'Hangar.link',
      url: 'https://hangar.link/',
      tag: 'FLOTTE 3D',
      desc: 'Visualiser et comparer la taille des vaisseaux.',
      accent: 'cyan',
    },
  ],
  metiers: [
    {
      name: 'UEX Corp',
      url: 'https://uexcorp.space/',
      tag: 'PRIX LIVE',
      desc: 'Cours en temps réel des commodités, minerais et routes commerciales.',
      accent: 'emerald',
    },
    {
      name: 'SC Cargo Deck',
      url: 'https://sccargodeck.com/',
      tag: 'ROUTES 5.0',
      desc: 'Optimiseur de trajets cargo avec alertes de pannes stations.',
      accent: 'amber',
    },
    {
      name: 'SCMiner',
      url: 'https://scminer.rocks/',
      tag: 'MINAGE',
      desc: 'Outil communautaire dédié aux minerais, têtes et raffineries.',
      accent: 'emerald',
    },
  ],
  combat: [
    {
      name: 'Erkul Calculator',
      url: 'https://erkul.games/calculator',
      tag: 'ARMEMENT',
      desc: 'Optimiser DPS, portée, vitesse des projectiles et boucliers.',
      accent: 'red',
    },
    {
      name: 'StoppingPower',
      url: 'https://stoppingpower.io/',
      tag: 'TTK & BALISTIQUE',
      desc: 'Simulateur de dégâts et comparaison d’armes.',
      accent: 'amber',
    },
  ],
  endgame: [
    {
      name: 'Exec Hangar Timer',
      url: 'https://exec.xyxyll.com/',
      tag: 'PYRO CZ',
      desc: 'Chronomètre en direct des Executive Hangars de Pyro.',
      accent: 'red',
    },
    {
      name: 'SC Crafter',
      url: 'https://sccrafter.com/',
      tag: 'CRAFTING T0',
      desc: 'Plans, matériaux et seuils de qualité.',
      accent: 'amber',
    },
    {
      name: 'UEX Corp',
      url: 'https://uexcorp.space/',
      tag: 'ÉCONOMIE',
      desc: 'Suivi des marges et opportunités de vente.',
      accent: 'emerald',
    },
  ],
  outils: [
    {
      name: 'RSI Hotfix Central',
      url: 'https://robertsspaceindustries.com/spectrum/community/SC/forum/190048/thread/star-citizen-alpha-5-0-live-hotfix-central',
      tag: 'SPECTRUM',
      desc: 'Suivi officiel des correctifs LIVE Alpha 5.0.',
      accent: 'cyan',
    },
    {
      name: 'RSI Known Issues',
      url: 'https://support.robertsspaceindustries.com/hc/en-us/sections/360002667153-Known-Issues',
      tag: 'SUPPORT CIG',
      desc: 'Liste officielle des problèmes connus et contournements.',
      accent: 'amber',
    },
  ],
};

const SECTION_ALIAS: Record<string, string> = {
  '01-preparation': 'debuter',
  '02-bases-vol': 'debuter',
  '03-metiers': 'metiers',
  '04-vaisseaux': 'vaisseaux',
  '05-combat-loi': 'combat',
  '06-pyro-endgame': 'endgame',
  '07-outils': 'outils',
  '01-debuter': 'debuter',
  '02-univers': 'univers',
  '03-survie-loi': 'survie-loi',
  '05-metiers': 'metiers',
  '06-combat': 'combat',
  '07-endgame': 'endgame',
  '08-outils': 'outils',
};

export function getExternalToolsForSection(sectionId?: string): ExternalToolLink[] {
  if (!sectionId) return [];
  const mapped = SECTION_ALIAS[sectionId] ?? sectionId;
  return SECTION_EXTERNAL_TOOLS[mapped] ?? [];
}
