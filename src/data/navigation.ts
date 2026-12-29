export type HudTheme = 'cyan' | 'emerald' | 'amber' | 'red';

export interface GuidePageMeta {
  slug: string;
  title: string;
  section: string;
  theme: HudTheme;
  isPilot?: boolean;
  banner?: string;
  bannerAlt?: string;
}

export interface GuideSection {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  theme: HudTheme;
  topTab: string;
  banner?: string;
  bannerAlt?: string;
  pages: GuidePageMeta[];
}

export interface TopNavTab {
  id: string;
  label: string;
  href: string;
  sections: string[];
}

export const TOP_NAV_TABS: TopNavTab[] = [
  {
    id: 'preparation',
    label: '01. PRÉPARATION',
    href: '/01-debuter/06-controles-et-reglages/',
    sections: ['01-preparation'],
  },
  {
    id: 'bases',
    label: '02. BASES & VOL',
    href: '/01-debuter/03-inventaire-et-equipement/',
    sections: ['02-bases-vol'],
  },
  {
    id: 'metiers',
    label: '03. MÉTIERS',
    href: '/05-metiers/01-missions-debutant/',
    sections: ['03-metiers'],
  },
  {
    id: 'vaisseaux',
    label: '04. VAISSEAUX',
    href: '/04-vaisseaux/01-classes-et-roles/',
    sections: ['04-vaisseaux'],
  },
  {
    id: 'combat',
    label: '05. COMBAT & LOI',
    href: '/06-combat/01-bases-du-dogfight/',
    sections: ['05-combat-loi'],
  },
  {
    id: 'endgame',
    label: '06. PYRO & ENDGAME',
    href: '/02-univers/03-systeme-pyro-et-jump-points/',
    sections: ['06-pyro-endgame'],
  },
  {
    id: 'outils',
    label: '07. OUTILS',
    href: '/08-outils/01-checklist-prevol/',
    sections: ['07-outils'],
  },
];

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: '01-preparation',
    code: '01',
    title: 'Préparation & Univers',
    shortTitle: 'Préparation',
    description:
      'Avant de décoller : régler ses contrôles et graphismes, comprendre Stanton, choisir son spawn et maîtriser le mobiGlas.',
    theme: 'cyan',
    topTab: 'preparation',
    banner: '/images/banner-stanton.jpg',
    bannerAlt: 'Station orbitale Port Tressler au-dessus de microTech dans le système Stanton',
    pages: [
      { slug: '01-debuter/06-controles-et-reglages', title: 'Contrôles & Réglages', section: '01-preparation', theme: 'cyan' },
      { slug: '02-univers/02-systeme-stanton', title: 'Système Stanton', section: '01-preparation', theme: 'cyan' },
      { slug: '01-debuter/01-creation-et-spawn', title: 'Création & Spawn', section: '01-preparation', theme: 'cyan' },
      { slug: '01-debuter/02-interface-et-mobiglas', title: 'Interface & mobiGlas', section: '01-preparation', theme: 'cyan' },
    ],
  },
  {
    id: '02-bases-vol',
    code: '02',
    title: 'Bases, Vol & Survie',
    shortTitle: 'Bases & Vol',
    description:
      'Tes premières heures en jeu : équipement, besoins vitaux, hangars ASOP, pilotage Master Modes, Saut Quantique et imprint médical.',
    theme: 'cyan',
    topTab: 'bases',
    banner: '/images/banner-starter-avenger-titan.jpg',
    bannerAlt: 'Aegis Avenger Titan sur une plateforme de décollage',
    pages: [
      { slug: '01-debuter/03-inventaire-et-equipement', title: 'Inventaire & Équipement', section: '02-bases-vol', theme: 'cyan' },
      { slug: '03-survie-loi/01-besoins-et-environnements', title: 'Besoins & Environnements', section: '02-bases-vol', theme: 'amber' },
      { slug: '01-debuter/04-hangars-et-asop', title: 'Hangars & Bornes ASOP', section: '02-bases-vol', theme: 'cyan' },
      {
        slug: '01-debuter/05-decollage-vol-et-atterrissage',
        title: 'Décollage, Vol & Atterrissage',
        section: '02-bases-vol',
        theme: 'cyan',
        isPilot: true,
      },
      { slug: '02-univers/01-starmap-et-navigation', title: 'Starmap & Navigation', section: '02-bases-vol', theme: 'cyan' },
      { slug: '03-survie-loi/02-systeme-medical', title: 'Système Médical', section: '02-bases-vol', theme: 'amber' },
    ],
  },
  {
    id: '03-metiers',
    code: '03',
    title: 'Missions & Métiers (aUEC)',
    shortTitle: 'Métiers',
    description:
      'Gagner tes premiers aUEC : missions débutant, réputation, bunkers FPS, cargo/hauling, minage, raffinage et salvage.',
    theme: 'emerald',
    topTab: 'metiers',
    banner: '/images/banner-minage.jpg',
    bannerAlt: 'Opération de minage spatial avec MISC Prospector et Odyssey',
    pages: [
      { slug: '05-metiers/01-missions-debutant', title: 'Missions Débutant', section: '03-metiers', theme: 'emerald' },
      { slug: '02-univers/04-reputation-et-factions', title: 'Réputation & Factions', section: '03-metiers', theme: 'cyan' },
      { slug: '05-metiers/02-bunkers-et-fps', title: 'Bunkers & FPS', section: '03-metiers', theme: 'emerald' },
      { slug: '05-metiers/03-cargo-et-hauling', title: 'Cargo & Hauling', section: '03-metiers', theme: 'emerald' },
      { slug: '05-metiers/04-minage-complet', title: 'Minage Complet', section: '03-metiers', theme: 'emerald' },
      { slug: '05-metiers/05-raffinage-et-vente', title: 'Raffinage & Vente', section: '03-metiers', theme: 'emerald' },
      { slug: '05-metiers/06-salvage-et-recyclage', title: 'Salvage & Recyclage', section: '03-metiers', theme: 'emerald' },
    ],
  },
  {
    id: '04-vaisseaux',
    code: '04',
    title: 'Technique & Vaisseaux',
    shortTitle: 'Vaisseaux',
    description:
      'Optimiser ton matériel une fois les bases acquises : classes de vaisseaux, achat/location en aUEC, fitting, énergie et ingénierie.',
    theme: 'cyan',
    topTab: 'vaisseaux',
    banner: '/images/banner-starter-cutter.png',
    bannerAlt: 'Vaisseau starter Drake Cutter posé dans un hangar',
    pages: [
      { slug: '04-vaisseaux/01-classes-et-roles', title: 'Classes & Rôles', section: '04-vaisseaux', theme: 'cyan' },
      { slug: '04-vaisseaux/05-progression-achat-vaisseaux', title: 'Progression & Achat de Vaisseaux', section: '04-vaisseaux', theme: 'cyan' },
      { slug: '04-vaisseaux/02-composants-et-fitting', title: 'Composants & Fitting', section: '04-vaisseaux', theme: 'cyan' },
      { slug: '04-vaisseaux/03-gestion-energie-et-signature', title: 'Énergie & Signature', section: '04-vaisseaux', theme: 'cyan' },
      { slug: '04-vaisseaux/04-ingenierie-et-reparations', title: 'Ingénierie & Réparations', section: '04-vaisseaux', theme: 'cyan' },
    ],
  },
  {
    id: '05-combat-loi',
    code: '05',
    title: 'Combat Spatial & Loi',
    shortTitle: 'Combat & Loi',
    description:
      'Dogfight Master Modes, missiles et tourelles, chasse aux primes PvE, gestion du CrimeStat et évasion de Klescher.',
    theme: 'red',
    topTab: 'combat',
    banner: '/images/banner-combat.jpg',
    bannerAlt: 'Chasseur Anvil F7C Hornet en combat spatial',
    pages: [
      { slug: '06-combat/01-bases-du-dogfight', title: 'Bases du Dogfight', section: '05-combat-loi', theme: 'red' },
      { slug: '06-combat/02-missiles-et-tourelles', title: 'Missiles & Tourelles', section: '05-combat-loi', theme: 'red' },
      { slug: '06-combat/03-bounty-hunting-pve', title: 'Bounty Hunting PvE', section: '05-combat-loi', theme: 'red' },
      { slug: '03-survie-loi/03-crimestat-et-juridictions', title: 'CrimeStat & Juridictions', section: '05-combat-loi', theme: 'red' },
      { slug: '03-survie-loi/04-prison-klescher', title: 'Prison de Klescher', section: '05-combat-loi', theme: 'red' },
    ],
  },
  {
    id: '06-pyro-endgame',
    code: '06',
    title: 'Pyro, PvP & Endgame',
    shortTitle: 'Pyro & Endgame',
    description:
      'Quitter Stanton vers Pyro et Nyx : Jump Points, méta aUEC/h, zones contestées PvP, événements dynamiques, piraterie et multicrew.',
    theme: 'amber',
    topTab: 'endgame',
    banner: '/images/banner-pyro.jpg',
    bannerAlt: 'Descente atmosphérique dans le système Pyro',
    pages: [
      {
        slug: '02-univers/03-systeme-pyro-et-jump-points',
        title: 'Système Pyro & Jump Points',
        section: '06-pyro-endgame',
        theme: 'red',
        banner: '/images/banner-pyro.jpg',
        bannerAlt: 'Descente atmosphérique au-dessus de Pyro III dans le système Pyro',
      },
      { slug: '07-endgame/01-meta-rentabilite-auec', title: 'Méta Rentabilité aUEC/h', section: '06-pyro-endgame', theme: 'emerald' },
      { slug: '07-endgame/02-zones-contestees-et-pvp', title: 'Zones Contestées & PvP', section: '06-pyro-endgame', theme: 'red' },
      { slug: '07-endgame/03-evenements-dynamiques', title: 'Événements Dynamiques', section: '06-pyro-endgame', theme: 'amber' },
      { slug: '07-endgame/04-piraterie-et-contre-piraterie', title: 'Piraterie & Contre-Piraterie', section: '06-pyro-endgame', theme: 'red' },
      { slug: '07-endgame/05-jeu-en-multicrew-et-org', title: 'Multicrew & Organisations', section: '06-pyro-endgame', theme: 'amber' },
    ],
  },
  {
    id: '07-outils',
    code: '07',
    title: 'Outils, Checklists & SOS',
    shortTitle: 'Outils',
    description:
      'Checklist pré-vol interactive, résolution des bugs courants, glossaire Star Citizen et annuaire des meilleurs sites communautaires.',
    theme: 'cyan',
    topTab: 'outils',
    banner: '/images/img-mobiglas.webp',
    bannerAlt: 'Interface mobiGlas Star Citizen',
    pages: [
      { slug: '08-outils/01-checklist-prevol', title: 'Checklist Pré-vol', section: '07-outils', theme: 'cyan' },
      { slug: '08-outils/02-resolution-bugs-courants', title: 'Résolution des Bugs Courants', section: '07-outils', theme: 'cyan' },
      { slug: '08-outils/03-glossaire-et-outils-externes', title: 'Glossaire & Outils Externes', section: '07-outils', theme: 'cyan' },
    ],
  },
];

export const ALL_GUIDE_PAGES: GuidePageMeta[] = GUIDE_SECTIONS.flatMap((s) => s.pages);

export function getSectionById(id?: string): GuideSection | undefined {
  return GUIDE_SECTIONS.find((s) => s.id === id);
}

export function getSectionBySlug(slug?: string): GuideSection | undefined {
  if (!slug) return undefined;
  return GUIDE_SECTIONS.find((s) => s.pages.some((p) => p.slug === slug));
}
