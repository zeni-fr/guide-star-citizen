export type HudTheme = 'cyan' | 'emerald' | 'amber' | 'red' | 'gold';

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
  hubSlug: string;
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
    label: 'PRÉPARATION',
    href: '/dossiers/preparation/',
    sections: ['01-preparation'],
  },
  {
    id: 'bases-vol',
    label: 'VOL & SURVIE',
    href: '/dossiers/bases-vol/',
    sections: ['02-bases-vol'],
  },
  {
    id: 'metiers',
    label: 'MÉTIERS',
    href: '/dossiers/metiers/',
    sections: ['03-metiers'],
  },
  {
    id: 'vaisseaux',
    label: 'VAISSEAUX',
    href: '/dossiers/vaisseaux/',
    sections: ['04-vaisseaux'],
  },
  {
    id: 'combat',
    label: 'COMBAT',
    href: '/dossiers/combat-loi/',
    sections: ['05-combat-loi'],
  },
  {
    id: 'endgame',
    label: 'ENDGAME',
    href: '/dossiers/pyro-endgame/',
    sections: ['06-pyro-endgame'],
  },
  {
    id: 'outils',
    label: 'OUTILS',
    href: '/dossiers/outils/',
    sections: ['07-outils'],
  },
];

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: '01-preparation',
    hubSlug: 'preparation',
    code: '01',
    title: 'Préparation & Univers',
    shortTitle: 'Préparation',
    description:
      'Avant de décoller : prérequis PC, traduction FR, Starter Pack, réglages AZERTY, système Stanton, choix du spawn et mobiGlas.',
    theme: 'cyan',
    topTab: 'preparation',
    banner: '/images/banner-stanton.webp',
    bannerAlt: 'Station orbitale Port Tressler au-dessus de microTech dans le système Stanton',
    pages: [
      { slug: 'debuter/bienvenue-installation-et-fr', title: 'Installation, Traduction FR & Starter Pack', section: '01-preparation', theme: 'cyan' },
      { slug: 'debuter/controles-et-reglages', title: 'Contrôles & Réglages', section: '01-preparation', theme: 'cyan' },
      { slug: 'univers/systeme-stanton', title: 'Système Stanton', section: '01-preparation', theme: 'cyan' },
      { slug: 'debuter/creation-et-spawn', title: 'Création & Spawn', section: '01-preparation', theme: 'cyan' },
      { slug: 'debuter/interface-et-mobiglas', title: 'Interface & mobiGlas', section: '01-preparation', theme: 'cyan' },
    ],
  },
  {
    id: '02-bases-vol',
    hubSlug: 'bases-vol',
    code: '02',
    title: 'Bases, Vol & Survie',
    shortTitle: 'Vol & Survie',
    description:
      'Tes premières heures en jeu : équipement, besoins vitaux, hangars ASOP, pilotage Master Modes, Saut Quantique et imprint médical.',
    theme: 'cyan',
    topTab: 'bases-vol',
    banner: '/images/banner-starter-avenger-titan.webp',
    bannerAlt: 'Aegis Avenger Titan sur une plateforme de décollage',
    pages: [
      { slug: 'debuter/inventaire-et-equipement', title: 'Inventaire & Équipement', section: '02-bases-vol', theme: 'cyan' },
      { slug: 'survie-loi/besoins-et-environnements', title: 'Besoins & Environnements', section: '02-bases-vol', theme: 'amber' },
      { slug: 'debuter/hangars-et-asop', title: 'Hangars & Bornes ASOP', section: '02-bases-vol', theme: 'cyan' },
      {
        slug: 'debuter/decollage-vol-et-atterrissage',
        title: 'Décollage, Vol & Atterrissage',
        section: '02-bases-vol',
        theme: 'cyan',
        isPilot: true,
      },
      { slug: 'univers/starmap-et-navigation', title: 'Starmap & Navigation', section: '02-bases-vol', theme: 'cyan' },
      { slug: 'survie-loi/systeme-medical', title: 'Système Médical', section: '02-bases-vol', theme: 'amber' },
    ],
  },
  {
    id: '03-metiers',
    hubSlug: 'metiers',
    code: '03',
    title: 'Missions & Métiers (aUEC)',
    shortTitle: 'Métiers',
    description:
      'Gagner tes premiers aUEC : missions débutant, réputation, bunkers FPS, cargo/hauling, minage, raffinage, salvage et crafting par blueprints.',
    theme: 'emerald',
    topTab: 'metiers',
    banner: '/images/banner-minage.webp',
    bannerAlt: 'Opération de minage spatial avec MISC Prospector et Odyssey',
    pages: [
      { slug: 'metiers/missions-debutant', title: 'Missions Débutant', section: '03-metiers', theme: 'emerald' },
      { slug: 'univers/reputation-et-factions', title: 'Réputation & Factions', section: '03-metiers', theme: 'cyan' },
      { slug: 'metiers/bunkers-et-fps', title: 'Bunkers & FPS', section: '03-metiers', theme: 'emerald' },
      { slug: 'metiers/cargo-et-hauling', title: 'Cargo & Hauling', section: '03-metiers', theme: 'emerald' },
      { slug: 'metiers/minage-complet', title: 'Minage Complet', section: '03-metiers', theme: 'emerald' },
      { slug: 'metiers/raffinage-et-vente', title: 'Raffinage & Vente', section: '03-metiers', theme: 'emerald' },
      { slug: 'metiers/salvage-et-recyclage', title: 'Salvage & Recyclage', section: '03-metiers', theme: 'emerald' },
      { slug: 'metiers/crafting-et-blueprints', title: 'Crafting & Blueprints', section: '03-metiers', theme: 'emerald' },
    ],
  },
  {
    id: '04-vaisseaux',
    hubSlug: 'vaisseaux',
    code: '04',
    title: 'Technique & Vaisseaux',
    shortTitle: 'Vaisseaux',
    description:
      'Optimiser ton matériel une fois les bases acquises : classes de vaisseaux, achat/location en aUEC, fitting, énergie et ingénierie.',
    theme: 'cyan',
    topTab: 'vaisseaux',
    banner: '/images/banner-starter-cutter.webp',
    bannerAlt: 'Vaisseau starter Drake Cutter posé dans un hangar',
    pages: [
      { slug: 'vaisseaux/classes-et-roles', title: 'Classes & Rôles', section: '04-vaisseaux', theme: 'cyan' },
      { slug: 'vaisseaux/progression-achat-vaisseaux', title: 'Progression & Achat de Vaisseaux', section: '04-vaisseaux', theme: 'cyan' },
      { slug: 'vaisseaux/composants-et-fitting', title: 'Composants & Fitting', section: '04-vaisseaux', theme: 'cyan' },
      { slug: 'vaisseaux/gestion-energie-et-signature', title: 'Énergie & Signature', section: '04-vaisseaux', theme: 'cyan' },
      { slug: 'vaisseaux/ingenierie-et-reparations', title: 'Ingénierie & Réparations', section: '04-vaisseaux', theme: 'cyan' },
    ],
  },
  {
    id: '05-combat-loi',
    hubSlug: 'combat-loi',
    code: '05',
    title: 'Combat Spatial & Loi',
    shortTitle: 'Combat & Loi',
    description:
      'Dogfight Master Modes, missiles et tourelles, chasse aux primes PvE, gestion du CrimeStat et évasion de Klescher.',
    theme: 'red',
    topTab: 'combat',
    banner: '/images/banner-combat.webp',
    bannerAlt: 'Chasseur Anvil F7C Hornet en combat spatial',
    pages: [
      { slug: 'combat/bases-du-dogfight', title: 'Bases du Dogfight', section: '05-combat-loi', theme: 'red' },
      { slug: 'combat/missiles-et-tourelles', title: 'Missiles & Tourelles', section: '05-combat-loi', theme: 'red' },
      { slug: 'combat/bounty-hunting-pve', title: 'Bounty Hunting PvE', section: '05-combat-loi', theme: 'red' },
      { slug: 'survie-loi/crimestat-et-juridictions', title: 'CrimeStat & Juridictions', section: '05-combat-loi', theme: 'red' },
      { slug: 'survie-loi/prison-klescher', title: 'Prison de Klescher', section: '05-combat-loi', theme: 'red' },
    ],
  },
  {
    id: '06-pyro-endgame',
    hubSlug: 'pyro-endgame',
    code: '06',
    title: 'Pyro, Nyx, PvP & Secrets',
    shortTitle: 'Endgame & Secrets',
    description:
      'Quitter Stanton vers Pyro et Nyx : Jump Points, Levski, méta aUEC/h, zones contestées PvP, raids, piraterie, multicrew et secrets d\'experts.',
    theme: 'amber',
    topTab: 'endgame',
    banner: '/images/banner-pyro.webp',
    bannerAlt: 'Descente atmosphérique dans le système Pyro',
    pages: [
      {
        slug: 'univers/systeme-pyro-et-jump-points',
        title: 'Système Pyro & Jump Points',
        section: '06-pyro-endgame',
        theme: 'red',
        banner: '/images/banner-pyro.webp',
        bannerAlt: 'Descente atmosphérique au-dessus de Pyro III dans le système Pyro',
      },
      {
        slug: 'univers/systeme-nyx-et-levski',
        title: 'Système Nyx, Levski & Nyx I',
        section: '06-pyro-endgame',
        theme: 'amber',
        banner: '/images/spawn-levski.webp',
        bannerAlt: 'Station minière Levski dans le système Nyx',
      },
      { slug: 'endgame/meta-rentabilite-auec', title: 'Méta Rentabilité aUEC/h', section: '06-pyro-endgame', theme: 'emerald' },
      { slug: 'endgame/zones-contestees-et-pvp', title: 'Zones Contestées & PvP', section: '06-pyro-endgame', theme: 'red' },
      { slug: 'endgame/evenements-dynamiques', title: 'Événements Dynamiques', section: '06-pyro-endgame', theme: 'amber' },
      { slug: 'endgame/piraterie-et-contre-piraterie', title: 'Piraterie & Contre-Piraterie', section: '06-pyro-endgame', theme: 'red' },
      { slug: 'endgame/jeu-en-multicrew-et-org', title: 'Multicrew & Organisations', section: '06-pyro-endgame', theme: 'amber' },
      {
        slug: 'endgame/secrets-lieux-caches-et-astuces-experts',
        title: 'Secrets, Lieux Cachés & Astuces d\'Experts',
        section: '06-pyro-endgame',
        theme: 'amber',
        banner: '/images/img-yela.webp',
        bannerAlt: 'Ceinture d\'astéroïdes de Yela et secrets de Star Citizen',
      },
    ],
  },
  {
    id: '07-outils',
    hubSlug: 'outils',
    code: '07',
    title: 'Outils, Checklists & SOS',
    shortTitle: 'Outils',
    description:
      'Checklist pré-vol interactive, résolution des bugs courants, annuaire des sites communautaires vérifiés et dictionnaire complet (150 termes).',
    theme: 'cyan',
    topTab: 'outils',
    banner: '/images/img-starmap.webp',
    bannerAlt: 'Cartographie stellaire et outils du Compagnon Star Citizen',
    pages: [
      { slug: 'outils/checklist-prevol', title: 'Checklist Pré-vol', section: '07-outils', theme: 'cyan' },
      { slug: 'outils/resolution-bugs-courants', title: 'Résolution des Bugs Courants', section: '07-outils', theme: 'cyan' },
      { slug: 'outils/glossaire-et-outils-externes', title: 'Outils & Sites Externes', section: '07-outils', theme: 'cyan' },
      { slug: 'outils/dictionnaire-star-citizen', title: 'Dictionnaire Star Citizen', section: '07-outils', theme: 'cyan' },
    ],
  },
];

export const ALL_GUIDE_PAGES: GuidePageMeta[] = GUIDE_SECTIONS.flatMap((s) => s.pages);

const PAGE_MAP = new Map(ALL_GUIDE_PAGES.map((p) => [p.slug, p]));

export const LEGACY_SLUG_MAP: Record<string, string> = {
  '01-debuter/00-bienvenue-installation-et-fr': 'debuter/bienvenue-installation-et-fr',
  '01-debuter/01-creation-et-spawn': 'debuter/creation-et-spawn',
  '01-debuter/02-interface-et-mobiglas': 'debuter/interface-et-mobiglas',
  '01-debuter/03-inventaire-et-equipement': 'debuter/inventaire-et-equipement',
  '01-debuter/04-hangars-et-asop': 'debuter/hangars-et-asop',
  '01-debuter/05-decollage-vol-et-atterrissage': 'debuter/decollage-vol-et-atterrissage',
  '01-debuter/06-controles-et-reglages': 'debuter/controles-et-reglages',
  '02-univers/01-starmap-et-navigation': 'univers/starmap-et-navigation',
  '02-univers/02-systeme-stanton': 'univers/systeme-stanton',
  '02-univers/03-systeme-pyro-et-jump-points': 'univers/systeme-pyro-et-jump-points',
  '02-univers/04-reputation-et-factions': 'univers/reputation-et-factions',
  '02-univers/05-systeme-nyx-et-levski': 'univers/systeme-nyx-et-levski',
  '03-survie-loi/01-besoins-et-environnements': 'survie-loi/besoins-et-environnements',
  '03-survie-loi/02-systeme-medical': 'survie-loi/systeme-medical',
  '03-survie-loi/03-crimestat-et-juridictions': 'survie-loi/crimestat-et-juridictions',
  '03-survie-loi/04-prison-klescher': 'survie-loi/prison-klescher',
  '04-vaisseaux/01-classes-et-roles': 'vaisseaux/classes-et-roles',
  '04-vaisseaux/02-composants-et-fitting': 'vaisseaux/composants-et-fitting',
  '04-vaisseaux/03-gestion-energie-et-signature': 'vaisseaux/gestion-energie-et-signature',
  '04-vaisseaux/04-ingenierie-et-reparations': 'vaisseaux/ingenierie-et-reparations',
  '04-vaisseaux/05-progression-achat-vaisseaux': 'vaisseaux/progression-achat-vaisseaux',
  '05-metiers/01-missions-debutant': 'metiers/missions-debutant',
  '05-metiers/02-bunkers-et-fps': 'metiers/bunkers-et-fps',
  '05-metiers/03-cargo-et-hauling': 'metiers/cargo-et-hauling',
  '05-metiers/04-minage-complet': 'metiers/minage-complet',
  '05-metiers/05-raffinage-et-vente': 'metiers/raffinage-et-vente',
  '05-metiers/06-salvage-et-recyclage': 'metiers/salvage-et-recyclage',
  '05-metiers/07-crafting-et-blueprints': 'metiers/crafting-et-blueprints',
  '06-combat/01-bases-du-dogfight': 'combat/bases-du-dogfight',
  '06-combat/02-missiles-et-tourelles': 'combat/missiles-et-tourelles',
  '06-combat/03-bounty-hunting-pve': 'combat/bounty-hunting-pve',
  '07-endgame/01-meta-rentabilite-auec': 'endgame/meta-rentabilite-auec',
  '07-endgame/02-zones-contestees-et-pvp': 'endgame/zones-contestees-et-pvp',
  '07-endgame/03-evenements-dynamiques': 'endgame/evenements-dynamiques',
  '07-endgame/04-piraterie-et-contre-piraterie': 'endgame/piraterie-et-contre-piraterie',
  '07-endgame/05-jeu-en-multicrew-et-org': 'endgame/jeu-en-multicrew-et-org',
  '07-endgame/06-secrets-lieux-caches-et-astuces-experts': 'endgame/secrets-lieux-caches-et-astuces-experts',
  '08-outils/01-checklist-prevol': 'outils/checklist-prevol',
  '08-outils/02-resolution-bugs-courants': 'outils/resolution-bugs-courants',
  '08-outils/03-glossaire-et-outils-externes': 'outils/glossaire-et-outils-externes',
  '08-outils/04-dictionnaire-star-citizen': 'outils/dictionnaire-star-citizen',
};

export const LEGACY_SLUG_REDIRECTS: Record<string, string> = Object.fromEntries(
  Object.entries(LEGACY_SLUG_MAP).map(([oldSlug, newSlug]) => [`/${oldSlug}/`, `/${newSlug}/`])
);

export const RELATED_SLUGS: Record<string, string[]> = {
  'debuter/bienvenue-installation-et-fr': ['debuter/controles-et-reglages', 'debuter/creation-et-spawn', 'outils/dictionnaire-star-citizen'],
  'debuter/controles-et-reglages': ['debuter/decollage-vol-et-atterrissage', 'debuter/interface-et-mobiglas', 'outils/checklist-prevol'],
  'univers/systeme-stanton': ['debuter/creation-et-spawn', 'univers/systeme-pyro-et-jump-points', 'univers/systeme-nyx-et-levski'],
  'debuter/creation-et-spawn': ['survie-loi/systeme-medical', 'debuter/hangars-et-asop', 'metiers/missions-debutant'],
  'debuter/interface-et-mobiglas': ['debuter/inventaire-et-equipement', 'univers/starmap-et-navigation', 'outils/dictionnaire-star-citizen'],
  'debuter/inventaire-et-equipement': ['survie-loi/besoins-et-environnements', 'survie-loi/systeme-medical', 'metiers/bunkers-et-fps'],
  'survie-loi/besoins-et-environnements': ['survie-loi/systeme-medical', 'debuter/inventaire-et-equipement', 'outils/checklist-prevol'],
  'debuter/hangars-et-asop': ['debuter/decollage-vol-et-atterrissage', 'metiers/cargo-et-hauling', 'outils/resolution-bugs-courants'],
  'debuter/decollage-vol-et-atterrissage': ['univers/starmap-et-navigation', 'outils/checklist-prevol', 'combat/bases-du-dogfight'],
  'univers/starmap-et-navigation': ['univers/systeme-stanton', 'univers/systeme-pyro-et-jump-points', 'univers/systeme-nyx-et-levski'],
  'survie-loi/systeme-medical': ['debuter/creation-et-spawn', 'metiers/bunkers-et-fps', 'endgame/zones-contestees-et-pvp'],
  'metiers/missions-debutant': ['univers/reputation-et-factions', 'vaisseaux/progression-achat-vaisseaux', 'endgame/meta-rentabilite-auec'],
  'univers/reputation-et-factions': ['metiers/missions-debutant', 'univers/systeme-nyx-et-levski', 'combat/bounty-hunting-pve'],
  'metiers/bunkers-et-fps': ['survie-loi/systeme-medical', 'metiers/crafting-et-blueprints', 'endgame/zones-contestees-et-pvp'],
  'metiers/cargo-et-hauling': ['endgame/meta-rentabilite-auec', 'vaisseaux/progression-achat-vaisseaux', 'outils/glossaire-et-outils-externes'],
  'metiers/minage-complet': ['metiers/raffinage-et-vente', 'univers/systeme-nyx-et-levski', 'metiers/crafting-et-blueprints'],
  'metiers/raffinage-et-vente': ['metiers/minage-complet', 'metiers/salvage-et-recyclage', 'metiers/crafting-et-blueprints'],
  'metiers/salvage-et-recyclage': ['metiers/raffinage-et-vente', 'vaisseaux/ingenierie-et-reparations', 'endgame/meta-rentabilite-auec'],
  'metiers/crafting-et-blueprints': ['metiers/minage-complet', 'univers/systeme-nyx-et-levski', 'endgame/secrets-lieux-caches-et-astuces-experts'],
  'vaisseaux/classes-et-roles': ['vaisseaux/progression-achat-vaisseaux', 'vaisseaux/composants-et-fitting', 'debuter/bienvenue-installation-et-fr'],
  'vaisseaux/progression-achat-vaisseaux': ['metiers/missions-debutant', 'endgame/meta-rentabilite-auec', 'endgame/secrets-lieux-caches-et-astuces-experts'],
  'vaisseaux/composants-et-fitting': ['vaisseaux/gestion-energie-et-signature', 'endgame/secrets-lieux-caches-et-astuces-experts', 'outils/glossaire-et-outils-externes'],
  'vaisseaux/gestion-energie-et-signature': ['vaisseaux/composants-et-fitting', 'vaisseaux/ingenierie-et-reparations', 'combat/bases-du-dogfight'],
  'vaisseaux/ingenierie-et-reparations': ['outils/checklist-prevol', 'endgame/jeu-en-multicrew-et-org', 'metiers/salvage-et-recyclage'],
  'combat/bases-du-dogfight': ['combat/missiles-et-tourelles', 'vaisseaux/gestion-energie-et-signature', 'combat/bounty-hunting-pve'],
  'combat/missiles-et-tourelles': ['combat/bases-du-dogfight', 'vaisseaux/composants-et-fitting', 'endgame/jeu-en-multicrew-et-org'],
  'combat/bounty-hunting-pve': ['univers/reputation-et-factions', 'survie-loi/crimestat-et-juridictions', 'endgame/meta-rentabilite-auec'],
  'survie-loi/crimestat-et-juridictions': ['survie-loi/prison-klescher', 'endgame/piraterie-et-contre-piraterie', 'univers/systeme-pyro-et-jump-points'],
  'survie-loi/prison-klescher': ['survie-loi/crimestat-et-juridictions', 'endgame/piraterie-et-contre-piraterie', 'outils/resolution-bugs-courants'],
  'univers/systeme-pyro-et-jump-points': ['univers/systeme-nyx-et-levski', 'endgame/meta-rentabilite-auec', 'endgame/zones-contestees-et-pvp'],
  'univers/systeme-nyx-et-levski': ['univers/systeme-pyro-et-jump-points', 'metiers/minage-complet', 'endgame/secrets-lieux-caches-et-astuces-experts'],
  'endgame/meta-rentabilite-auec': ['metiers/cargo-et-hauling', 'univers/systeme-nyx-et-levski', 'endgame/secrets-lieux-caches-et-astuces-experts'],
  'endgame/zones-contestees-et-pvp': ['endgame/secrets-lieux-caches-et-astuces-experts', 'univers/systeme-pyro-et-jump-points', 'endgame/evenements-dynamiques'],
  'endgame/evenements-dynamiques': ['endgame/jeu-en-multicrew-et-org', 'univers/systeme-nyx-et-levski', 'endgame/zones-contestees-et-pvp'],
  'endgame/piraterie-et-contre-piraterie': ['survie-loi/crimestat-et-juridictions', 'metiers/cargo-et-hauling', 'endgame/secrets-lieux-caches-et-astuces-experts'],
  'endgame/jeu-en-multicrew-et-org': ['vaisseaux/ingenierie-et-reparations', 'combat/missiles-et-tourelles', 'endgame/evenements-dynamiques'],
  'endgame/secrets-lieux-caches-et-astuces-experts': ['endgame/zones-contestees-et-pvp', 'univers/systeme-nyx-et-levski', 'vaisseaux/progression-achat-vaisseaux'],
  'outils/checklist-prevol': ['debuter/decollage-vol-et-atterrissage', 'vaisseaux/ingenierie-et-reparations', 'outils/resolution-bugs-courants'],
  'outils/resolution-bugs-courants': ['outils/checklist-prevol', 'univers/systeme-nyx-et-levski', 'outils/glossaire-et-outils-externes'],
  'outils/glossaire-et-outils-externes': ['outils/dictionnaire-star-citizen', 'vaisseaux/composants-et-fitting', 'endgame/secrets-lieux-caches-et-astuces-experts'],
  'outils/dictionnaire-star-citizen': ['outils/glossaire-et-outils-externes', 'debuter/bienvenue-installation-et-fr', 'outils/checklist-prevol'],
};

export function getRelatedPages(slug?: string): GuidePageMeta[] {
  if (!slug) return [];
  const slugs = RELATED_SLUGS[slug] ?? [];
  return slugs.map((s) => PAGE_MAP.get(s)).filter((p): p is GuidePageMeta => Boolean(p));
}

export function getSectionById(id?: string): GuideSection | undefined {
  return GUIDE_SECTIONS.find((s) => s.id === id);
}

export function getSectionBySlug(slug?: string): GuideSection | undefined {
  if (!slug) return undefined;
  return GUIDE_SECTIONS.find((s) => s.pages.some((p) => p.slug === slug));
}
