export type GlossaryCategory =
  | 'pilotage'
  | 'combat'
  | 'economie'
  | 'survie'
  | 'univers'
  | 'technique';

export interface GlossaryEntry {
  term: string;
  aka?: string;
  category: GlossaryCategory;
  definition: string;
  link?: { label: string; href: string };
}

export const GLOSSARY_CATEGORIES: Array<{
  id: 'all' | GlossaryCategory;
  label: string;
  accent: string;
}> = [
  { id: 'all', label: 'Tous', accent: '#E5BE53' },
  { id: 'pilotage', label: 'Vol & Pilotage', accent: '#38BDF8' },
  { id: 'combat', label: 'Vaisseaux & Combat', accent: '#EF4444' },
  { id: 'economie', label: 'Métiers, Éco & Craft', accent: '#10B981' },
  { id: 'survie', label: 'Survie, Médical & Loi', accent: '#F59E0B' },
  { id: 'univers', label: 'Univers & Endgame', accent: '#A78BFA' },
  { id: 'technique', label: 'Technique & Compte', accent: '#94A3B8' },
];

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  // ======================== VOL & PILOTAGE ========================
  {
    term: 'ASOP',
    aka: 'Automated Ship Organization Program',
    category: 'pilotage',
    definition:
      'Borne informatique dans les spatioports et stations qui permet d’appeler ton vaisseau dans un hangar, de le ranger (Store), de faire un Claim d’assurance et de valider ton Insured Loadout.',
    link: { label: 'Hangars & ASOP', href: '/debuter/hangars-et-asop/' },
  },
  {
    term: 'ATC',
    aka: 'Air Traffic Control',
    category: 'pilotage',
    definition:
      'Contrôle du trafic aérien d’une station ou d’un spatioport. On l’appelle avec L-Alt + N pour demander l’ouverture des portes du hangar au décollage ou l’assignation d’un hangar à l’atterrissage.',
    link: { label: 'Décollage & Vol', href: '/debuter/decollage-vol-et-atterrissage/' },
  },
  {
    term: 'Coupled / Decoupled',
    aka: 'Mode Couplé / Découplé',
    category: 'pilotage',
    definition:
      'En mode Coupled, l’ordinateur de bord (IFCS) corrige automatiquement ta trajectoire et freine dès que tu relâches les touches. En Decoupled, ton vaisseau conserve son inertie newtonienne : tu peux glisser dans une direction tout en visant ailleurs.',
    link: { label: 'Bases du Dogfight', href: '/combat/bases-du-dogfight/' },
  },
  {
    term: 'ESP',
    aka: 'Enhanced Stick Precision',
    category: 'pilotage',
    definition:
      'Aide au pilotage qui réduit légèrement la sensibilité des commandes lorsque ton viseur s’approche d’une cible, afin de stabiliser la visée (surtout utile au joystick / HOTAS).',
  },
  {
    term: 'Flight Ready',
    aka: 'R-Alt + R',
    category: 'pilotage',
    definition:
      'Commande rapide qui allume simultanément l’alimentation, les moteurs, les boucliers et les armes d’un vaisseau pour le rendre prêt au décollage.',
  },
  {
    term: 'G-Safe',
    aka: 'Sécurité Accélération G',
    category: 'pilotage',
    definition:
      'Limiteur de vol qui empêche le vaisseau d’effectuer des manœuvres trop violentes pouvant provoquer un voile noir (blackout) ou voile rouge (redout) chez le pilote.',
  },
  {
    term: 'HUD',
    aka: 'Head-Up Display',
    category: 'pilotage',
    definition:
      'Affichage tête haute projeté sur la visière du casque ou le pare-brise du cockpit : vitesse, altitude, ciblage, boucliers et alertes.',
  },
  {
    term: 'IFCS',
    aka: 'Intelligent Flight Control System',
    category: 'pilotage',
    definition:
      'Ordinateur de vol embarqué qui traduit tes commandes clavier/souris/joystick en poussée sur les propulseurs principaux et de manœuvre.',
  },
  {
    term: 'Impound',
    aka: 'Mise en fourrière',
    category: 'pilotage',
    definition:
      'Sanction automatique lorsqu’un vaisseau bloque un pad ou un hangar sans autorisation ATC. Le vaisseau est téléporté en fourrière et nécessite une amende ou un temps d’attente à l’ASOP pour le récupérer.',
  },
  {
    term: 'Jump Gate / Jump Point',
    aka: 'Portail de Saut',
    category: 'pilotage',
    definition:
      'Tunnel spatial reliant deux systèmes stellaires (ex. Stanton ↔ Pyro ↔ Nyx). Se traverse en équipant un Jump Drive et en maintenant sa trajectoire dans le vortex.',
    link: { label: 'Pyro & Jump Points', href: '/univers/systeme-pyro-et-jump-points/' },
  },
  {
    term: 'Lagrange (L1–L5)',
    aka: 'Points de Lagrange',
    category: 'pilotage',
    definition:
      'Zones orbitales stables autour des planètes (ex. HUR-L1, CRU-L1, ARC-L1) où sont construites les stations spatiales avec raffineries, boutiques et services RRR.',
  },
  {
    term: 'Master Modes',
    aka: 'SCM vs NAV',
    category: 'pilotage',
    definition:
      'Système de vol qui sépare deux modes distincts : SCM (vitesse modérée, boucliers et armes actifs pour le combat et le travail) et NAV (haute vitesse et Saut Quantique, mais boucliers et armes désactivés).',
    link: { label: 'Décollage & Vol', href: '/debuter/decollage-vol-et-atterrissage/' },
  },
  {
    term: 'MFD',
    aka: 'Multi-Function Display',
    category: 'pilotage',
    definition:
      'Écrans multifonctions intégrés au cockpit permettant de gérer l’énergie, les boucliers, les communications, les armes, la cible et le statut d’ingénierie.',
  },
  {
    term: 'NAV Mode',
    aka: 'Navigation Mode',
    category: 'pilotage',
    definition:
      'Mode de vol haute vitesse dédié aux déplacements et au Quantum Travel. En passant en NAV, tes boucliers se vident et tes armes se désactivent : évite d’y entrer sous le feu ennemi.',
  },
  {
    term: 'OM',
    aka: 'Orbital Marker (OM-1 à OM-6)',
    category: 'pilotage',
    definition:
      'Six balises de saut quantique placées en orbite autour de chaque planète et lune pour contourner la sphère planétaire avant de descendre vers une cible de l’autre côté.',
  },
  {
    term: 'QT',
    aka: 'Quantum Travel / Saut Quantique',
    category: 'pilotage',
    definition:
      'Voyage ultra-rapide à l’intérieur d’un système stellaire (jusqu’à ~20 % de la vitesse de la lumière), alimenté par le Quantum Drive et le Quantum Fuel.',
    link: { label: 'Starmap & Navigation', href: '/univers/starmap-et-navigation/' },
  },
  {
    term: 'RRR',
    aka: 'Refuel, Repair, Rearm',
    category: 'pilotage',
    definition:
      'Services de ravitaillement en carburant (Hydrogène + Quantum), réparation de coque et réarmement de munitions/missiles accessibles sur les pads et hangars via le mobiGlas.',
  },
  {
    term: 'SCM',
    aka: 'Space Combat Maneuvering',
    category: 'pilotage',
    definition:
      'Mode de vol standard de combat et d’activité (minage, salvage, approche) où les armes, les boucliers et les outils industriels sont pleinement opérationnels.',
  },
  {
    term: 'Spool / Calibrate',
    aka: 'Préchauffage & Calibration QT',
    category: 'pilotage',
    definition:
      'Les deux étapes automatiques avant un Saut Quantique : le moteur quantique charge son énergie (Spool) pendant que l’ordinateur verrouille la destination visée (Calibrate).',
  },
  {
    term: 'Starmap',
    aka: 'Carte Stellaire (F2)',
    category: 'pilotage',
    definition:
      'Application du mobiGlas (touche F2) qui affiche la carte 3D des systèmes, planètes, stations et permet de tracer une route Quantum.',
  },
  {
    term: 'TVI',
    aka: 'Total Velocity Indicator',
    category: 'pilotage',
    definition:
      'Petit marqueur sur le HUD indiquant la direction réelle vers laquelle se déplace ton vaisseau (utile en mode Decoupled ou en atmosphère pour ne pas heurter le sol ou une station).',
  },
  {
    term: 'VTOL',
    aka: 'Vertical Take-Off and Landing (K)',
    category: 'pilotage',
    definition:
      'Poussée verticale orientable (touche K sur les vaisseaux compatibles comme le Cutlass ou le Valkyrie) pour stabiliser le vol stationnaire et décoller sous forte gravité.',
  },
  {
    term: '6DoF',
    aka: 'Six Degrees of Freedom',
    category: 'pilotage',
    definition:
      'Vol spatial sur 6 axes indépendants : avancer/reculer, gauche/droite (Strafe), haut/bas, tangage (Pitch), lacet (Yaw) et roulis (Roll).',
  },
  {
    term: 'Boost / Afterburner',
    aka: 'Surpuissance propulseurs (L-Shift)',
    category: 'pilotage',
    definition:
      'Surcharge temporaire des propulseurs qui augmente fortement l’accélération, le freinage et la rotation de ton vaisseau jusqu’à épuisement de la jauge de boost.',
  },
  {
    term: 'Cruise Control',
    aka: 'Régulateur de vitesse (Alt + C)',
    category: 'pilotage',
    definition:
      'Maintient automatiquement ton vaisseau à la vitesse réglée par le limiteur sans avoir à garder la touche Z enfoncée.',
  },
  {
    term: 'EVA',
    aka: 'Extra-Vehicular Activity',
    category: 'pilotage',
    definition:
      'Sortie dans le vide spatial en combinaison pressurisée (sans vaisseau) pour explorer une épave, aborder un vaisseau en Soft Death ou réparer un panneau externe.',
  },
  {
    term: 'HOTAS / HOSAS',
    aka: 'Joystick + Manette des gaz / Double Joystick',
    category: 'pilotage',
    definition:
      'Configurations de périphériques de pilotage : HOTAS (un manche + une manette des gaz) ou HOSAS (deux manches simultanés, très prisé pour le 6DoF et le dogfight).',
    link: { label: 'Contrôles & Réglages', href: '/debuter/controles-et-reglages/' },
  },
  {
    term: 'LEO',
    aka: 'Low Planetary Orbit',
    category: 'pilotage',
    definition:
      'Stations spatiales situées en orbite basse juste au-dessus des grandes villes de Stanton : Everus Harbor (Hurston), Seraphim Station (Crusader), Baijini Point (ArcCorp) et Port Tressler (microTech).',
  },
  {
    term: 'LMB / RMB / MMB',
    aka: 'Boutons souris (Gauche / Droit / Molette)',
    category: 'pilotage',
    definition:
      'Abréviations anglaises utilisées dans les raccourcis du guide : LMB = clic gauche, RMB = clic droit, MMB = clic molette (souvent utilisé pour changer de mode Master Modes ou tirer des missiles).',
  },
  {
    term: 'Pitch / Yaw / Roll / Strafe',
    aka: 'Les 4 mouvements de pilotage',
    category: 'pilotage',
    definition:
      'Pitch = cabrer/piquer le nez ; Yaw = pivoter gauche/droite ; Roll = roulis sur l’axe longitudinal (A/E) ; Strafe = glisser latéralement ou verticalement (Q/D, Espace/Ctrl).',
  },
  {
    term: 'Quantum Spline',
    aka: 'Saut quantique orbital courbé',
    category: 'pilotage',
    definition:
      'Trajectoire courbe automatique autour d’une planète ou d’une lune lorsqu’on saute vers un avant-poste situé de l’autre côté de l’astre.',
  },
  {
    term: 'Speed Limiter',
    aka: 'Limiteur de vitesse (Molette)',
    category: 'pilotage',
    definition:
      'Curseur réglable à la molette qui plafonne la vitesse maximale du vaisseau : indispensable pour atterrir en douceur dans un hangar sans heurter les parois.',
  },

  // ======================== VAISSEAUX & COMBAT ========================
  {
    term: 'Alpha Damage',
    aka: 'Dégâts par salve',
    category: 'combat',
    definition:
      'Quantité brute de dégâts infligés en un seul tir simultané de toutes tes armes (par opposition au DPS soutenu sur la durée). Crucial sur les canons lourds et torpilles.',
  },
  {
    term: 'Balistique vs Énergie',
    aka: 'Ballistic / Laser / Repeater / Cannon',
    category: 'combat',
    definition:
      'Les armes à énergie (lasers) se rechargent via le condensateur du vaisseau (munitions infinies) et excellent contre les boucliers. Les armes balistiques utilisent des munitions limitées et percent/détruisent efficacement la coque et les composants.',
    link: { label: 'Composants & Fitting', href: '/vaisseaux/composants-et-fitting/' },
  },
  {
    term: 'Chaff / Noise',
    aka: 'Contre-mesure Brouilleur (J)',
    category: 'combat',
    definition:
      'Nuage électromagnétique largué derrière ton vaisseau pour briser le verrouillage radar ennemi et empêcher les missiles ou capteurs de te suivre pendant quelques secondes.',
  },
  {
    term: 'CS / EM / IR',
    aka: 'Signatures Cross-Section, Électromagnétique, Infrarouge',
    category: 'combat',
    definition:
      'Les trois signatures qui déterminent à quelle distance un radar ou un missile te détecte : CS = taille physique de la coque, EM = consommation électrique, IR = chaleur dégagée.',
    link: { label: 'Énergie & Signature', href: '/vaisseaux/gestion-energie-et-signature/' },
  },
  {
    term: 'Distortion',
    aka: 'Armes à Distorsion',
    category: 'combat',
    definition:
      'Type d’armement non létal qui surcharge les composants électriques d’un vaisseau jusqu’à l’éteindre temporairement sans détruire la coque (très utilisé en piraterie ou capture).',
  },
  {
    term: 'DPS',
    aka: 'Damage Per Second',
    category: 'combat',
    definition:
      'Dégâts moyens infligés par seconde. Distinction importante entre le Burst DPS (en rafale courte) et le Sustained DPS (sur la durée en tenant compte de la recharge du condensateur).',
  },
  {
    term: 'EMP',
    aka: 'Electromagnetic Pulse',
    category: 'combat',
    definition:
      'Onde de choc électromagnétique à courte portée (ex. Aegis Avenger Warlock, Sabre Raven) qui désactive brutalement les boucliers et systèmes des vaisseaux proches.',
  },
  {
    term: 'Engineering / Resource Network',
    aka: 'Ingénierie de bord 5.0',
    category: 'combat',
    definition:
      'Système physique de gestion interne du vaisseau : distribution d’énergie par segments (Power Pips), relais de fusibles, incendies à bord, usure et réparation de composants en vol.',
    link: { label: 'Ingénierie & Réparations', href: '/vaisseaux/ingenierie-et-reparations/' },
  },
  {
    term: 'Fitting / Loadout',
    aka: 'Équipement du vaisseau',
    category: 'combat',
    definition:
      'Configuration complète des armes et composants internes (boucliers, powerplant, refroidisseurs, Quantum Drive) montés sur un vaisseau.',
  },
  {
    term: 'Flare / Decoy',
    aka: 'Leurre anti-missile (H)',
    category: 'combat',
    definition:
      'Contre-mesure lancée pour détourner les missiles entrants (IR, EM ou CS). Un appui prolongé permet d’en larguer plusieurs en salve.',
  },
  {
    term: 'Fuse / Relais',
    aka: 'Fusibles d’ingénierie',
    category: 'combat',
    definition:
      'Pièces physiques insérées dans les boîtiers muraux des vaisseaux multicrew pour acheminer le courant entre le générateur et les systèmes. En 5.0, un relais fonctionne dès 1 fusible actif.',
  },
  {
    term: 'Gimbal vs Fixed',
    aka: 'Monture mobile vs Fixe (G)',
    category: 'combat',
    definition:
      'En mode Fixed, les armes tirent droit devant le nez du vaisseau (cadence maximale). En mode Gimbal (touche G), les canons pivotent légèrement pour suivre la cible automatiquement.',
  },
  {
    term: 'Grade A / B / C / D',
    aka: 'Qualité des composants',
    category: 'combat',
    definition:
      'Hiérarchie de performance des composants de vaisseau : D (basique) à A (haut de gamme). En Alpha 5.0, les Grade A Military et Stealth ne s’achètent plus en boutique : uniquement loot PvPvE ou crafting.',
  },
  {
    term: 'Lead PIP / Lag PIP',
    aka: 'Indicateur de visée',
    category: 'combat',
    definition:
      'Marqueur prédictif de tir : le Lead PIP se place devant la cible (tu tires dans le cercle) ; le Lag PIP se projette depuis ton viseur (tu places le point directement sur la partie du vaisseau ennemi à toucher).',
  },
  {
    term: 'PDC',
    aka: 'Point Defense Cannon',
    category: 'combat',
    definition:
      'Tourelles automatisées de défense rapprochée (sur vaisseaux capitaux comme le Polaris ou l’Idris) qui interceptent automatiquement missiles, torpilles et petits chasseurs.',
  },
  {
    term: 'Power Pips',
    aka: 'Segments d’énergie (F5–F8)',
    category: 'combat',
    definition:
      'Unités d’énergie fournies par ton Powerplant que tu répartis entre armes, boucliers, propulseurs, refroidisseurs et radar sur le MFD Power ou via les touches F5–F8.',
  },
  {
    term: 'QED / Snare / Dampener',
    aka: 'Quantum Enforcement Device',
    category: 'combat',
    definition:
      'Dispositif d’interdiction quantique (ex. RSI Mantis, Cutlass Blue) capable soit d’empêcher une cible de sauter en QT (Dampener), soit de l’arracher en plein saut quantique (Snare).',
    link: { label: 'Piraterie & Contre-Piraterie', href: '/endgame/piraterie-et-contre-piraterie/' },
  },
  {
    term: 'Size (S1 à S10)',
    aka: 'Taille de composant / arme',
    category: 'combat',
    definition:
      'Échelle de taille normalisée des armes, missiles et composants internes : S1 (petit chasseur), S2 (moyen), S3 (lourd/sub-capital), S4+ (capital). En 5.0, les pièces ≤ S2 sont remplaçables manuellement en vol.',
  },
  {
    term: 'Soft Death / Hard Death',
    aka: 'Mort douce / Destruction totale',
    category: 'combat',
    definition:
      'Soft Death : le vaisseau perd toute alimentation et dérive dans l’espace, mais l’intérieur, l’équipage et la cargaison restent intacts et abordables. Hard Death : explosion totale de la coque.',
  },
  {
    term: 'TTK',
    aka: 'Time To Kill',
    category: 'combat',
    definition:
      'Temps moyen nécessaire pour neutraliser un vaisseau ou un joueur en combat. Rééquilibré en Alpha 5.0 : plus court sur les petits châssis, plus long et tactique sur les gros vaisseaux.',
  },
  {
    term: 'VLRT / LRT / MRT / HRT / VHRT / ERT',
    aka: 'Niveaux de primes PvE',
    category: 'combat',
    definition:
      'Échelle de difficulté des contrats de chasse aux primes (Bounty Hunting) : de Very Low Risk Target (VLRT, chasseur léger) jusqu’à Extreme Risk Target (ERT, gros vaisseaux et escorte lourde).',
    link: { label: 'Bounty Hunting PvE', href: '/combat/bounty-hunting-pve/' },
  },
  {
    term: 'Bubble Shield vs Quadrant Shield',
    aka: 'Bouclier bulle vs 4 faces',
    category: 'combat',
    definition:
      'Les petits boucliers (S1–S2) forment une bulle globale autour du vaisseau, tandis que les gros boucliers (S3+) sont divisés en 4 faces indépendantes (avant, arrière, gauche, droite) qu’il faut orienter au combat.',
  },
  {
    term: 'Capacitor',
    aka: 'Condensateur d’armes énergie',
    category: 'combat',
    definition:
      'Réserve de tirs rechargeable qui alimente les armes laser/énergie. Plus tu alloues de Power Pips aux armes, plus le condensateur se recharge vite.',
  },
  {
    term: 'FPS',
    aka: 'First-Person Shooter (Combat à pied)',
    category: 'combat',
    definition:
      'Phases de tir à la première personne hors vaisseau : bunkers, complexes Distribution Centres, abordages de vaisseaux, Contested Zones et raids.',
    link: { label: 'Bunkers & FPS', href: '/metiers/bunkers-et-fps/' },
  },
  {
    term: 'Gunship / Capital Ship',
    aka: 'Canonnière / Vaisseau Capital',
    category: 'combat',
    definition:
      'Gunship : vaisseau lourdement armé de tourelles multicrew (ex. Redeemer, Hammerhead, Corsair). Capital : géant de flotte (Polaris, Idris, 890 Jump) nécessitant un équipage complet et de la logistique.',
  },
  {
    term: 'Manned / Remote Turret',
    aka: 'Tourelle habitée / télécommandée',
    category: 'combat',
    definition:
      'Une Manned Turret demande à un joueur de s’asseoir physiquement dans la tourelle ; une Remote Turret se contrôle à distance depuis un siège copilote ou opérateur.',
    link: { label: 'Missiles & Tourelles', href: '/combat/missiles-et-tourelles/' },
  },
  {
    term: 'Quantum Interdiction',
    aka: 'Interception en Saut Quantique',
    category: 'combat',
    definition:
      'Embuscade tendue sur une route quantique populaire (à l’aide d’un RSI Mantis) qui force un vaisseau en transit à sortir brutalement du Quantum Travel.',
  },
  {
    term: 'Snub Fighter',
    aka: 'Chasseur parasite sans Quantum',
    category: 'combat',
    definition:
      'Micro-chasseur ultra-agile dépourvu de Quantum Drive (ex. Kruger P-52 Merlin, Mirai Fury), transporté dans le hangar d’un vaisseau mère (Constellation, Carrack, Polaris).',
  },
  {
    term: 'Staggered Fire',
    aka: 'Tir alterné',
    category: 'combat',
    definition:
      'Mode de tir qui décale le départ de chaque canon au lieu de tous les tirer en même temps, créant un flux continu plus facile à maintenir sur une cible agile.',
  },
  {
    term: 'Sub-Targeting',
    aka: 'Ciblage de sous-composant',
    category: 'combat',
    definition:
      'Technique permettant de verrouiller précisément un élément du vaisseau ennemi (moteurs, générateur, tourelles) pour le neutraliser sans détruire sa cargaison.',
  },

  // ======================== MÉTIERS, ÉCO & CRAFT ========================
  {
    term: 'aUEC / UEC',
    aka: 'Alpha United Earth Credits',
    category: 'economie',
    definition:
      'Monnaie utilisée en jeu durant la phase Alpha (aUEC). Elle est conservée entre les mises à jour grâce à la LTP sauf en cas de wipe complet. L’UEC sera la monnaie finale après la sortie 1.0.',
  },
  {
    term: 'Blueprint',
    aka: 'Plan de fabrication',
    category: 'economie',
    definition:
      'Schéma technique débloqué via des factions, contrats, raids ou troc (Wikelo) permettant de fabriquer une arme, une armure ou un composant spécifique dans un fabricateur.',
    link: { label: 'Crafting & Blueprints', href: '/metiers/crafting-et-blueprints/' },
  },
  {
    term: 'Cambio-Lite SRT',
    aka: 'Outil de réparation RMC',
    category: 'economie',
    definition:
      'Accessoire de Multi-Tool (ou pistolet dédié) chargé en canisters RMC pour réparer la coque et les composants endommagés d’un vaisseau sur le terrain.',
  },
  {
    term: 'Cargo Grid',
    aka: 'Grille magnétique de soute',
    category: 'economie',
    definition:
      'Plancher aimanté d’une soute qui verrouille physiquement les caisses SCU afin qu’elles ne bougent pas et ne détruisent pas le vaisseau durant les manœuvres.',
  },
  {
    term: 'CM / CMAT / UCM',
    aka: 'Construction Materials',
    category: 'economie',
    definition:
      'Matériaux issus de la désintégration structurelle (Fracture + Disintegrate) d’une épave en salvage. Contrairement au RMC, les débris structuraux doivent être raffinés en CMAT en Alpha 5.0.',
    link: { label: 'Salvage & Recyclage', href: '/metiers/salvage-et-recyclage/' },
  },
  {
    term: 'Crafting Tier 0',
    aka: 'Fabrication d’objets',
    category: 'economie',
    definition:
      'Première itération du système d’artisanat (active en Alpha 5.0) combinant blueprints, minerais raffinés notés en qualité (1–1 000) et fabricateurs en station ou embarqués.',
    link: { label: 'Crafting & Blueprints', href: '/metiers/crafting-et-blueprints/' },
  },
  {
    term: 'Fabricator / Fabricateur',
    aka: 'Atelier de fabrication',
    category: 'economie',
    definition:
      'Machine industrielle permettant de transformer des matériaux raffinés en équipement à partir d’un blueprint. Actif en station et à bord des Anvil Carrack, Drake Ironclad Assault et Drake Clipper en 5.0.',
    link: { label: 'Crafting & Blueprints', href: '/metiers/crafting-et-blueprints/' },
  },
  {
    term: 'Freight Elevator',
    aka: 'Ascenseur de fret',
    category: 'economie',
    definition:
      'Plateforme élévatrice située dans ton hangar personnel permettant de faire monter tes caisses SCU, véhicules ou équipements depuis l’entrepôt de la station (ou de les stocker).',
    link: { label: 'Cargo & Hauling', href: '/metiers/cargo-et-hauling/' },
  },
  {
    term: 'Hauling',
    aka: 'Transport contractuel de fret',
    category: 'economie',
    definition:
      'Contrats de livraison de caisses fournis par des guildes (Covalex, Red Wind, Shubin). Contrairement au commerce libre, tu n’avances aucun capital en aUEC et tu gagnes de la réputation + des blueprints.',
    link: { label: 'Cargo & Hauling', href: '/metiers/cargo-et-hauling/' },
  },
  {
    term: 'Hull Scraping',
    aka: 'Grattage de coque',
    category: 'economie',
    definition:
      'Technique de salvage consistant à décaper le blindage d’une épave avec des faisceaux dédiés pour récolter du RMC immédiatement vendable ou utilisable en réparation.',
  },
  {
    term: 'Inert Material',
    aka: 'Matériau inerte',
    category: 'economie',
    definition:
      'Roche sans valeur aspirée en même temps que le minerai utile lors du minage. Elle occupe de la place dans tes sacs et est éliminée lors du raffinage.',
  },
  {
    term: 'MG Scrip / Wikelo Favor',
    aka: 'Monnaies de troc 5.0',
    category: 'economie',
    definition:
      'Jetons obtenus sur les patrouilles et escortes Foxwell/Eckhart (50 MG Scrip = 1 Wikelo Favor), échangeables chez Wikelo’s Emporium contre des blueprints permanents et des vaisseaux rares.',
  },
  {
    term: 'NQA',
    aka: 'No Questions Asked',
    category: 'economie',
    definition:
      'Terminaux de vente clandestins (ex. Grim HEX, Pyro, décharges) qui rachètent les marchandises volées, la drogue et le fret illégal sans poser de questions, souvent avec une décote.',
  },
  {
    term: 'Qualité (1 à 1 000)',
    aka: 'Grade de pureté des ressources',
    category: 'economie',
    definition:
      'Note attribuée aux minerais depuis le Crafting T0. Elle ne change pas le prix chez les PNJ, mais les paliers >750 à 900+ sont très recherchés pour crafter de meilleurs objets ou revendre aux joueurs.',
    link: { label: 'Minage Complet', href: '/metiers/minage-complet/' },
  },
  {
    term: 'Quantanium',
    aka: 'Minerai instable à haute valeur',
    category: 'economie',
    definition:
      'Minerai très lucratif qui se dégrade rapidement une fois extrait : tu disposes d’un temps limité pour rejoindre une raffinerie avant qu’il n’explose dans ta soute.',
  },
  {
    term: 'Raffinage (Refinery)',
    aka: 'Traitement du minerai brut',
    category: 'economie',
    definition:
      'Procédé en station (L1–L5, Pyro) qui purifie tes minerais bruts en caisses SCU revendables au prix fort ou utilisables en crafting. La méthode Dinyx Solventation offre le meilleur rendement contre un temps plus long.',
    link: { label: 'Raffinage & Vente', href: '/metiers/raffinage-et-vente/' },
  },
  {
    term: 'RMC',
    aka: 'Recycled Material Composite',
    category: 'economie',
    definition:
      'Matériau composite récupéré par Hull Scraping. Il se revend très bien ou sert de consommable dans les outils de réparation manuelle (Cambio-Lite SRT).',
  },
  {
    term: 'SCU',
    aka: 'Standard Cargo Unit',
    category: 'economie',
    definition:
      'Unité standard de volume de cargaison dans Star Citizen (1 SCU ≈ 1,95 m³). Les caisses existent en formats physiques de 1, 2, 4, 8, 16, 24 et 32 SCU.',
  },
  {
    term: 'Tractor Beam / MaxLift / ATLS',
    aka: 'Rayon tracteur',
    category: 'economie',
    definition:
      'Outils à faisceau magnétique permettant de déplacer caisses, composants et armes sans effort : embout TruHold sur Multi-Tool (petites caisses), fusil MaxLift (jusqu’à 32 SCU) ou exosquelette Argo ATLS.',
  },
  {
    term: 'Dinyx Solventation',
    aka: 'Méthode de raffinage haut rendement',
    category: 'economie',
    definition:
      'Procédé de raffinage lent mais très peu coûteux et au rendement maximal en minerai purifié. Privilégié quand tu ne vends pas dans l’urgence.',
    link: { label: 'Raffinage & Vente', href: '/metiers/raffinage-et-vente/' },
  },
  {
    term: 'Fracture / Disintegrate',
    aka: 'Salvage structurel',
    category: 'economie',
    definition:
      'Les deux étapes du recyclage structurel : Fracture brise le châssis de l’épave en blocs, puis Disintegrate les aspire dans le tampon de matériaux de construction (à raffiner en CMAT).',
    link: { label: 'Salvage & Recyclage', href: '/metiers/salvage-et-recyclage/' },
  },
  {
    term: 'Gadgets & Modules de minage',
    aka: 'Sabir, Optimum, Rieger, Surge, Stampede',
    category: 'economie',
    definition:
      'Accessoires consommables ou fixés sur la tête de minage/la roche pour réduire la résistance, agrandir la zone verte ou augmenter la puissance sur les gros rochers difficiles.',
    link: { label: 'Minage Complet', href: '/metiers/minage-complet/' },
  },
  {
    term: 'Instability / Resistance / Overcharge',
    aka: 'Paramètres de fracturation minière',
    category: 'economie',
    definition:
      'Resistance = dureté de la roche face au laser ; Instability = tremblements de la jauge d’énergie ; Overcharge = zone rouge dangereuse qui fait exploser le rocher et endommage ton vaisseau.',
  },
  {
    term: 'ROC / Prospector / MOLE / Golem',
    aka: 'Véhicules et vaisseaux de minage',
    category: 'economie',
    definition:
      'Les 4 piliers du minage : Greycat ROC (véhicule terrestre pour gemmes), Drake Golem et MISC Prospector (vaisseaux solo), Argo MOLE (vaisseau multicrew à 3 tourelles minières).',
  },
  {
    term: 'Savrilium',
    aka: 'Minerai rare endgame (Nyx)',
    category: 'economie',
    definition:
      'Ressource de très haute valeur (~150k aUEC/SCU) présente notamment dans les géodes de la Ceinture de Keeger (Nyx) et requise dans certaines recettes de crafting capital (ex. Main Powerplant S4).',
  },
  {
    term: 'Tête de minage (Helix / Hofstede / Impact)',
    aka: 'Mining Laser Head',
    category: 'economie',
    definition:
      'Laser monté sur le bras minier du vaisseau qui détermine la puissance brute, la taille de la fenêtre optimale et le nombre d’emplacements de modules (Helix I/II craftables chez Shubin).',
  },
  {
    term: 'Wikelo’s Emporium',
    aka: 'Marchand de troc endgame',
    category: 'economie',
    definition:
      'Réseau de 59 contrats d’échange (contre ressources rares ou Wikelo Favors) permettant d’obtenir des blueprints permanents et des variantes uniques de vaisseaux.',
  },

  // ======================== SURVIE, MÉDICAL & LOI ========================
  {
    term: 'Armistice Zone',
    aka: 'Zone d’armistice',
    category: 'survie',
    definition:
      'Périmètre sécurisé autour des villes et stations où le tir d’armes (à pied ou en vaisseau) est bloqué ou sévèrement sanctionné par les tourelles de défense.',
  },
  {
    term: 'ASD',
    aka: 'Armes / Équipements de Faction',
    category: 'survie',
    definition:
      'Équipements rares et variantes spéciales lootables dans les bunkers, complexes FPS et zones sécurisées, très prisés des joueurs et sur le marché communautaire.',
  },
  {
    term: 'Beacon (Medical / Transport)',
    aka: 'Balise de détresse',
    category: 'survie',
    definition:
      'Contrat d’urgence créé par un joueur à terre (Incapacitated) ou bloqué sans vaisseau pour appeler un médecin ou un transporteur contre une récompense en aUEC.',
  },
  {
    term: 'Comm Array',
    aka: 'Satellite de surveillance',
    category: 'survie',
    definition:
      'Relais orbital qui détecte les crimes dans sa zone (icône satellite en haut à droite). S’il est piraté et désactivé avec une Tigerclaw, aucun CrimeStat n’est enregistré dans le secteur.',
    link: { label: 'CrimeStat & Juridictions', href: '/survie-loi/crimestat-et-juridictions/' },
  },
  {
    term: 'CrimeStat (CS1 à CS5)',
    aka: 'Indice de criminalité',
    category: 'survie',
    definition:
      'Niveau de recherche criminelle dans l’espace UEE (Stanton) : CS1–CS2 = amendes payables à un terminal ; CS3+ = chasseurs de primes joueurs lancés à tes trousses et prison de Klescher à la mort/capture.',
    link: { label: 'CrimeStat & Juridictions', href: '/survie-loi/crimestat-et-juridictions/' },
  },
  {
    term: 'Hemozal / MedPen',
    aka: 'Seringue de soin rapide (C)',
    category: 'survie',
    definition:
      'Auto-injecteur médical d’urgence (touche C) qui remonte rapidement tes PV et stoppe les hémorragies. D’autres pens traitent les toxines, radiations ou la fatigue.',
  },
  {
    term: 'Imprint / Regeneration',
    aka: 'Point de réapparition médical',
    category: 'survie',
    definition:
      'Sauvegarde biométrique enregistrée dans une clinique (ville, station orbitale ou vaisseau médical) qui détermine l’endroit où ton personnage réapparaît après sa mort.',
    link: { label: 'Système Médical', href: '/survie-loi/systeme-medical/' },
  },
  {
    term: 'Incapacitated',
    aka: 'À terre / Inconscient',
    category: 'survie',
    definition:
      'État critique avant la mort définitive : tu ne peux plus bouger mais un allié ou un médecin peut te réanimer au MedGun ou au MedPen avant la fin du compte à rebours.',
  },
  {
    term: 'Klescher',
    aka: 'Prison de Klescher (Aberdeen)',
    category: 'survie',
    definition:
      'Centre pénitentiaire souterrain sur la lune Aberdeen (Hurston) où tu purges ta peine après une mort/arrestation avec CS3+. Tu peux réduire ta peine en minant des Merits ou tenter une évasion.',
    link: { label: 'Prison de Klescher', href: '/survie-loi/prison-klescher/' },
  },
  {
    term: 'MedBed (Tier 1 / 2 / 3)',
    aka: 'Lits médicaux',
    category: 'survie',
    definition:
      'Trois niveaux de lits de soin : T3 (blessures légères, ex. C8R Pisces, Cutlass Red, Nursa, Clipper), T2 (blessures moyennes, ex. Carrack, 890 Jump), T1 (soigne tout, hôpitaux et Apollo/Capital).',
  },
  {
    term: 'MedGel (Panacea)',
    aka: 'Consommable de régénération',
    category: 'survie',
    definition:
      'Cartouches de gel biomédical à charger dans les lits médicaux de vaisseaux pour permettre la régénération et les soins avancés en expédition longue durée.',
  },
  {
    term: 'MedGun (ParaMed)',
    aka: 'Pistolet médical',
    category: 'survie',
    definition:
      'Outil médical avancé permettant de diagnostiquer les blessures, réanimer un allié à distance et doser différents médicaments (Hemozal, Roxaphen, Demexatrine...).',
  },
  {
    term: 'Merits',
    aka: 'Points de réduction de peine',
    category: 'survie',
    definition:
      'Monnaie interne de la prison de Klescher gagnée en minant des cristaux ou en réparant des distributeurs d’oxygène : chaque Merit réduit ton temps de détention.',
  },
  {
    term: 'SPK',
    aka: 'Security Post Kareah',
    category: 'survie',
    definition:
      'Station de sécurité en orbite de Cellin (Crusader) abritant le terminal central permettant de pirater et d’effacer manuellement son CrimeStat à l’aide d’une puce Tigerclaw.',
  },
  {
    term: 'Tigerclaw',
    aka: 'Puce de piratage',
    category: 'survie',
    definition:
      'Clé électronique consommable (achetable à Grim HEX ou New Babbage) indispensable pour pirater un Comm Array ou effacer son casier judiciaire à Security Post Kareah.',
  },
  {
    term: 'Backspace',
    aka: 'Respawn d’urgence',
    category: 'survie',
    definition:
      'Maintenir la touche Retour Arrière (Backspace) tue volontairement ton personnage pour le faire réapparaître à son dernier Imprint médical en cas de blocage irrécupérable.',
  },
  {
    term: 'BDL',
    aka: 'Blood Drug Level (Taux de drogue)',
    category: 'survie',
    definition:
      'Jauge d’intoxication médicamenteuse qui grimpe à chaque injection de MedPen ou de drogue médicale. Dépasser le seuil provoque une overdose (vision trouble, démarche titubante, inconscience).',
    link: { label: 'Besoins & Environnements', href: '/survie-loi/besoins-et-environnements/' },
  },
  {
    term: 'Hypothermie / Hyperthermie',
    aka: 'Températures extrêmes',
    category: 'survie',
    definition:
      'Exposition au froid intense (ex. microTech) ou à la chaleur extrême (ex. Aberdeen, Pyro) qui réduit ton espérance de survie si tu ne portes pas une combinaison adaptée (Novikov, Pembroke, Stirling).',
  },
  {
    term: 'OxyPen',
    aka: 'Injecteur d’oxygène',
    category: 'survie',
    definition:
      'Seringue d’urgence (260 aUEC en pharmacie) qui recharge instantanément l’oxygène de ta combinaison sans augmenter ton BDL (vital dans le vide spatial ou à Klescher).',
  },
  {
    term: 'Undersuit',
    aka: 'Sous-combinaison spatiale',
    category: 'survie',
    definition:
      'Combinaison pressurisée obligatoire sous toute pièce d’armure : sans undersuit + casque, tu suffoques immédiatement dans le vide ou en atmosphère irrespirable.',
    link: { label: 'Inventaire & Équipement', href: '/debuter/inventaire-et-equipement/' },
  },

  // ======================== UNIVERS & ENDGAME ========================
  {
    term: 'Compboard',
    aka: 'Clés des Contested Zones (1 à 7)',
    category: 'univers',
    definition:
      'Sept cartes de données numérotées récupérées dans les Contested Zones de Pyro (Checkmate, Orbituary, Ruin) nécessaires pour ouvrir un Executive Hangar et réclamer un vaisseau.',
    link: { label: 'Zones Contestées & PvP', href: '/endgame/zones-contestees-et-pvp/' },
  },
  {
    term: 'CZ / Contested Zones',
    aka: 'Zones Contestées de Pyro',
    category: 'univers',
    definition:
      'Donjons FPS PvPvE situés dans les grandes stations de Pyro (Checkmate, Orbituary, Ruin Station) offrant composants Grade A, armes rares et Compboards.',
    link: { label: 'Zones Contestées & PvP', href: '/endgame/zones-contestees-et-pvp/' },
  },
  {
    term: 'Executive Hangar',
    aka: 'Hangar Exécutif (Pyro)',
    category: 'univers',
    definition:
      'Hangar secret de Pyro qui s’ouvre selon un cycle de 185 minutes (5 LEDs) et récompense l’équipe qui y insère les 7 Compboards par un vaisseau exclusif équipé en Grade A.',
  },
  {
    term: 'Nyx / Nyx I',
    aka: 'Système Nyx & planète frontière',
    category: 'univers',
    definition:
      'Troisième système stellaire jouable (avec Levski et la planète Nyx I ouverte en Alpha 5.0). Zone frontière riche en Guild Halls, raids InterSec et minerais rares, sans imprint ni RRR en surface.',
  },
  {
    term: 'OLP / PAF (Hathor)',
    aka: 'Orbital Laser Platform / Planetary Alignment Facility',
    category: 'univers',
    definition:
      'Complexes PvPvE multi-étapes dans Stanton liés au projet Hathor : alignement de paraboles au sol, activation de laser orbital et extraction de butin rare et composants Grade A.',
  },
  {
    term: 'Org',
    aka: 'Organisation (Guilde)',
    category: 'univers',
    definition:
      'Guilde de joueurs permettant de coordonner des opérations multicrew, des raids de flotte (TSG, Vanduul Incursion), de la logistique et du crafting en groupe.',
    link: { label: 'Multicrew & Orgs', href: '/endgame/jeu-en-multicrew-et-org/' },
  },
  {
    term: 'PvE / PvP / PvPvE',
    aka: 'Joueur vs Environnement / Joueur',
    category: 'univers',
    definition:
      'PvE = combat contre les PNJ uniquement ; PvP = affrontement entre joueurs ; PvPvE = activité où les joueurs affrontent des PNJ tout en pouvant croiser et combattre d’autres joueurs rivaux.',
  },
  {
    term: 'Pyro',
    aka: 'Système sans loi',
    category: 'univers',
    definition:
      'Système stellaire anarchique relié à Stanton et Nyx par Jump Gate. Pas de CrimeStat ni de police UEE, grosses primes, minerais haute qualité, mais danger PvP permanent.',
    link: { label: 'Système Pyro', href: '/univers/systeme-pyro-et-jump-points/' },
  },
  {
    term: 'Stanton',
    aka: 'Système de départ UEE',
    category: 'univers',
    definition:
      'Système corporatif sécurisé composé de 4 grandes planètes (Hurston, Crusader, ArcCorp, microTech) sous surveillance Comm Array. Idéal pour débuter et sécuriser ses ventes.',
    link: { label: 'Système Stanton', href: '/univers/systeme-stanton/' },
  },
  {
    term: 'TSG',
    aka: 'Tactical Strike Group',
    category: 'univers',
    definition:
      'Raid endgame permanent dans Nyx (faction InterSec, ~2,88 M aUEC + blueprints) combinant combat de flotte capital (chasseurs balistiques recommandés) et assaut FPS coordonné.',
    link: { label: 'Événements Dynamiques', href: '/endgame/evenements-dynamiques/' },
  },
  {
    term: 'BHG / CFP / HH / R&R',
    aka: 'Grandes factions du Verse',
    category: 'univers',
    definition:
      'BHG = Bounty Hunters Guild (primes légales) ; CFP = Citizens for Prosperity (colons légaux de Pyro) ; HH = Headhunters (gang rival de Pyro, 118 blueprints) ; R&R = Rough & Ready (stations neutres de Pyro).',
    link: { label: 'Réputation & Factions', href: '/univers/reputation-et-factions/' },
  },
  {
    term: 'Distribution Centre (DC)',
    aka: 'Centre de Distribution',
    category: 'univers',
    definition:
      'Immenses complexes industriels planétaires (Stanton) accueillant missions FPS, livraisons de fret, combats contre des gangs et loot d’armures/composants.',
  },
  {
    term: 'Grim HEX',
    aka: 'Station pirate (Yela, Stanton)',
    category: 'univers',
    definition:
      'Ancienne station minière cachée dans la ceinture d’astéroïdes de Yela. Refuge des joueurs hors-la-loi (CS3+) sans tourelles UEE, équipée de terminaux NQA et boutiques de Tigerclaw.',
  },
  {
    term: 'Jumptown / XenoThreat / Siege of Orison',
    aka: 'Événements dynamiques historiques',
    category: 'univers',
    definition:
      'Grands événements communautaires temporaires : guerre PvP de drogue (Jumptown), défense de flotte contre un groupe terroriste (XenoThreat) ou reprise de plateformes FPS à Orison contre les Nine Tails.',
  },
  {
    term: 'Levski',
    aka: 'Station minière indépendante (Delamar, Nyx)',
    category: 'univers',
    definition:
      'Base emblématique du système Nyx abritant le concessionnaire Teach’s Ship Shop, des contrats locaux (Recco Battaglia) et un point d’imprint orbital sûr avant de descendre sur Nyx I.',
  },
  {
    term: 'PSS (Alpha / Delta / Lambda / Theta)',
    aka: 'Stations orbitales de Nyx I',
    category: 'univers',
    definition:
      'Stations orbitales autour de Nyx I servant de base de respawn (imprint) et de RRR avant d’atterrir en surface. En 5.0, privilégie PSS Alpha, Lambda ou Theta (PSS Delta étant souvent saturée).',
  },
  {
    term: 'UEE',
    aka: 'United Empire of Earth',
    category: 'univers',
    definition:
      'Gouvernement humain galactique qui régit la loi, la marine et la monnaie (UEC) dans les systèmes civilisés comme Stanton, contrairement aux zones sans loi comme Pyro.',
  },
  {
    term: 'Vanduul / QV Rock Breaker',
    aka: 'Menaces et raids de Nyx',
    category: 'univers',
    definition:
      'Les Vanduul sont une espèce extraterrestre belliqueuse affrontée dans les contrats Vanduul Incursion ; QV Rock Breaker est une opération coop/PvPvE de Shubin dans la ceinture de Keeger (Savrilium + blueprints).',
  },

  // ======================== TECHNIQUE & COMPTE ========================
  {
    term: '30k',
    aka: 'Erreur 30000 (Déconnexion serveur)',
    category: 'technique',
    definition:
      'Code d’erreur historique indiquant une perte de connexion avec le serveur de jeu. Avec le Server Meshing et la Server Recovery, le serveur bascule désormais sans déconnecter le joueur dans la majorité des cas.',
    link: { label: 'Résolution des Bugs', href: '/outils/resolution-bugs-courants/' },
  },
  {
    term: 'CCU',
    aka: 'Cross-Chassis Upgrade',
    category: 'technique',
    definition:
      'Amélioration sur le site RSI (Pledge Store) permettant de transformer un vaisseau acheté en argent réel en un modèle plus cher en ne payant que la différence, tout en conservant son assurance initiale.',
  },
  {
    term: 'Claim',
    aka: 'Réclamation d’assurance',
    category: 'technique',
    definition:
      'Action au terminal ASOP qui demande à l’assurance de te livrer un exemplaire neuf d’un vaisseau détruit ou perdu après un délai d’attente.',
  },
  {
    term: 'Desync',
    aka: 'Désynchronisation client/serveur',
    category: 'technique',
    definition:
      'Décalage entre ce que ton écran affiche et la position réelle des vaisseaux/joueurs calculée par le serveur (téléportations, tirs qui ne touchent pas).',
  },
  {
    term: 'Genesis / Starchitect',
    aka: 'Socle technique Alpha 5.0',
    category: 'technique',
    definition:
      'Outils internes de CIG actifs en Alpha 5.0 (Planet Tech V5, génération procédurale structurée des points d’intérêt et gestion dynamique de la population PNJ).',
  },
  {
    term: 'Insured Loadout',
    aka: 'Snapshot d’équipement assuré',
    category: 'technique',
    definition:
      'Sauvegarde de la configuration actuelle de ton vaisseau validée au terminal ASOP. Indispensable après avoir monté des composants lootés ou craftés pour ne pas les perdre au prochain Claim.',
  },
  {
    term: 'Item Bricking',
    aka: 'Anti-duplication (4.8+)',
    category: 'technique',
    definition:
      'Mécanisme qui désactive définitivement les duplicatas de vaisseaux ou de composants récupérés frauduleusement après un Claim d’assurance.',
  },
  {
    term: 'LTI',
    aka: 'Lifetime Insurance',
    category: 'technique',
    definition:
      'Assurance coque à vie attachée à certains packs du Pledge Store. Elle évitera les frais de renouvellement d’assurance après la sortie 1.0, mais n’offre ni Claims gratuits ni instantanés.',
  },
  {
    term: 'LTP',
    aka: 'Long Term Persistence',
    category: 'technique',
    definition:
      'Base de données qui conserve tes aUEC, ta réputation, tes vaisseaux achetés en jeu et tes objets entre deux mises à jour majeures (sauf wipe explicitement annoncé par CIG).',
  },
  {
    term: 'mobiGlas',
    aka: 'Interface poignet (F1)',
    category: 'technique',
    definition:
      'Ordinateur personnel porté au poignet (touche F1) regroupant contrats, Starmap, inventaire/loadout, réputation, journal, portefeuille aUEC et services RRR.',
    link: { label: 'Interface & mobiGlas', href: '/debuter/interface-et-mobiglas/' },
  },
  {
    term: 'Pledge / Starter Pack',
    aka: 'Pack de jeu RSI',
    category: 'technique',
    definition:
      'Achat sur le site officiel Roberts Space Industries donnant accès au jeu et à un vaisseau de départ permanent. Tous les autres vaisseaux peuvent ensuite être achetés en jeu en aUEC.',
  },
  {
    term: 'Server Meshing / Shard',
    aka: 'Maillage serveur & instance',
    category: 'technique',
    definition:
      'Architecture qui relie plusieurs serveurs physiques au sein d’un même univers continu (Shard), permettant à des centaines de joueurs de partager Stanton, Pyro et Nyx sans écran de chargement.',
  },
  {
    term: 'Wipe',
    aka: 'Réinitialisation serveur',
    category: 'technique',
    definition:
      'Remise à zéro partielle ou totale des bases de données par CIG (aUEC, vaisseaux achetés en jeu, inventaire ou réputation) lors de changements techniques majeurs. Les achats Pledge Store ne sont jamais perdus.',
  },
  {
    term: 'Character Repair',
    aka: 'Réparation de personnage (Site RSI)',
    category: 'technique',
    definition:
      'Outil de dépannage dans ton compte sur robertsspaceindustries.com qui réinitialise la position de ton personnage à sa ville de départ en cas de bug bloquant, sans effacer tes aUEC ni tes vaisseaux.',
    link: { label: 'Résolution des Bugs', href: '/outils/resolution-bugs-courants/' },
  },
  {
    term: 'CIG / RSI',
    aka: 'Cloud Imperium Games / Roberts Space Industries',
    category: 'technique',
    definition:
      'CIG est le studio qui développe Star Citizen ; RSI désigne à la fois le portail web officiel du jeu et l’un des principaux constructeurs de vaisseaux dans l’univers.',
  },
  {
    term: 'Instanced Hangar / Hangar Personnel',
    aka: 'Hangar privé persistant',
    category: 'technique',
    definition:
      'Ton hangar dédié (attribué dans ta ville de départ) qui conserve physiquement tes décorations, caisses et véhicules entre tes sessions, sans être gêné par les autres joueurs.',
  },
  {
    term: 'LIVE / PTU / EPTU / Evocati',
    aka: 'Branches de serveurs Star Citizen',
    category: 'technique',
    definition:
      'LIVE = serveur principal stable ; PTU/EPTU = serveurs de test publics pour essayer les futurs patchs ; Evocati = premier cercle restreint de testeurs sous NDA.',
  },
  {
    term: 'Loaner',
    aka: 'Vaisseau de prêt',
    category: 'technique',
    definition:
      'Vaisseau temporairement mis à disposition dans ton hangar par CIG si tu possèdes un vaisseau concept qui n’est pas encore pilotable en jeu.',
  },
  {
    term: 'Melt / Store Credit / Buyback',
    aka: 'Échange sur le Pledge Store',
    category: 'technique',
    definition:
      'Melt = convertir un achat du site RSI en crédit boutique (Store Credit) pour acheter autre chose ; Buyback = racheter plus tard un pack précédemment fondu.',
  },
  {
    term: 'PNJ / NPC',
    aka: 'Personnage Non-Joueur',
    category: 'technique',
    definition:
      'Personnage contrôlé par l’intelligence artificielle du serveur (gardes de sécurité, pirates, marchands, pilotes de primes).',
  },
  {
    term: 'r_DisplayInfo',
    aka: 'Commande console de diagnostic',
    category: 'technique',
    definition:
      'Commande à taper dans la console du jeu (touche ² ou ~) : r_DisplayInfo 1 à 3 affiche tes FPS, la RAM utilisée, le nombre de joueurs sur le shard et la santé du serveur.',
  },
  {
    term: 'Shader Cache / Vulkan / DLSS / FSR',
    aka: 'Options graphiques & performances',
    category: 'technique',
    definition:
      'Vulkan est l’API graphique moderne remplaçant DirectX 11 ; DLSS (NVIDIA) et FSR (AMD) mettent l’image à l’échelle pour gagner des FPS ; vider le Shader Cache règle souvent les saccades après un patch.',
    link: { label: 'Contrôles & Réglages', href: '/debuter/controles-et-reglages/' },
  },
  {
    term: 'VOIP / FOIP',
    aka: 'Voice / Face Over IP',
    category: 'technique',
    definition:
      'VOIP = chat vocal de proximité intégré au jeu ; FOIP = suivi facial par webcam qui anime les expressions du visage de ton avatar en temps réel.',
  },
];
