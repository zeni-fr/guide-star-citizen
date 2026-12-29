# ARCHITECTURE & ARBORESCENCE — STAR CITIZEN GUIDE

## 1. Structure globale du projet (Astro pur + Tailwind CSS)

```text
/
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── assets/                 # Images, captures d'écran du jeu, bannières Hero
    ├── components/             # Composants HUD (HudCard, Keybind, HudBadge, Checklist, HudAlert)
    ├── layouts/
    │   └── MobiglasLayout.astro # Layout plein écran (Header horizontal, pas de 3 colonnes)
    ├── styles/
    │   └── mobiglas.css        # Variables CSS, thèmes contextuels, coins biseautés
    ├── pages/
    │   ├── index.astro         # Page d'accueil (Hub modulaire Bento)
    │   └── guides/
    │       └── [...slug].astro # Routeur dynamique pour les 36 fiches MDX
    └── content/
        ├── config.ts           # Schéma Zod de la collection "guides"
        └── guides/
            ├── 01-debuter/
            ├── 02-univers/
            ├── 03-survie-loi/
            ├── 04-vaisseaux/
            ├── 05-metiers/
            ├── 06-combat/
            ├── 07-endgame/
            └── 08-outils/
```

---

## 2. Navigation Horizontale (Header mobiGlas)

Les 8 dossiers sont regroupés dans la barre supérieure sous 6 onglets clairs (avec menu déroulant ou sous-navigation par section) :

1. **DÉBUTER** (`01-debuter` + `03-survie-loi`)
2. **UNIVERS** (`02-univers`)
3. **VAISSEAUX** (`04-vaisseaux`)
4. **MÉTIERS** (`05-metiers`)
5. **COMBAT & ENDGAME** (`06-combat` + `07-endgame`)
6. **OUTILS & CHECKLISTS** (`08-outils`)

---

## 3. Liste complète des 36 fiches, Thèmes & Layouts

Chaque fiche précise son thème (`cyan`, `emerald`, `amber`, `red`) et son type d'affichage (`guide`, `blueprint`, `map`, `dashboard`).

### `01-debuter/` — 01. Démarrage & Fondamentaux *(Thème : `cyan`)*

* \[x\] `01-creation-et-spawn.mdx` — Création & Spawn *(Layout : `guide`)*
* \[x\] `02-interface-et-mobiglas.mdx` — Interface & mobiGlas *(Layout : `guide`)*
* \[x\] `03-inventaire-et-equipement.mdx` — Inventaire & Équipement *(Layout : `guide`)*
* \[x\] `04-hangars-et-asop.mdx` — Hangars & Bornes ASOP *(Layout : `guide`)*
* \[x\] `05-decollage-vol-et-atterrissage.mdx` — Décollage, Vol & Atterrissage **(PAGE PILOTE — Layout : `guide`)**
* \[x\] `06-controles-et-reglages.mdx` — Contrôles & Réglages *(Layout : `dashboard`)*

### `02-univers/` — 02. Navigation, Univers & Systèmes

* \[x\] `01-starmap-et-navigation.mdx` — Starmap & Navigation *(Thème : `cyan` | Layout : `map`)*
* \[x\] `02-systeme-stanton.mdx` — Système Stanton *(Thème : `cyan` | Layout : `map`)*
* \[x\] `03-systeme-pyro-et-jump-points.mdx` — Système Pyro & Jump Points *(Thème : `red` | Layout : `map`)*
* \[x\] `04-reputation-et-factions.mdx` — Réputation & Factions *(Thème : `cyan` | Layout : `guide`)*

### `03-survie-loi/` — 03. Survie, Médical & Loi

* \[x\] `01-besoins-et-environnements.mdx` — Besoins & Environnements *(Thème : `amber` | Layout : `guide`)*
* \[x\] `02-systeme-medical.mdx` — Système Médical *(Thème : `amber` | Layout : `guide`)*
* \[x\] `03-crimestat-et-juridictions.mdx` — CrimeStat & Juridictions *(Thème : `red` | Layout : `guide`)*
* \[x\] `04-prison-klescher.mdx` — Prison de Klescher *(Thème : `red` | Layout : `guide`)*

### `04-vaisseaux/` — 04. Vaisseaux, Composants & Ingénierie *(Thème : `cyan`)*

* \[x\] `01-classes-et-roles.mdx` — Classes & Rôles *(Layout : `blueprint`)*
* \[x\] `02-composants-et-fitting.mdx` — Composants & Fitting *(Layout : `blueprint`)*
* \[x\] `03-gestion-energie-et-signature.mdx` — Énergie & Signature *(Layout : `blueprint`)*
* \[x\] `04-ingenierie-et-reparations.mdx` — Ingénierie & Réparations *(Layout : `blueprint`)*
* \[x\] `05-progression-achat-vaisseaux.mdx` — Progression & Achat de Vaisseaux *(Layout : `guide`)*

### `05-metiers/` — 05. Métiers & Argent *(Thème : `emerald`)*

* \[x\] `01-missions-debutant.mdx` — Missions Débutant *(Layout : `guide`)*
* \[x\] `02-bunkers-et-fps.mdx` — Bunkers & FPS *(Layout : `guide`)*
* \[x\] `03-cargo-et-hauling.mdx` — Cargo & Hauling *(Layout : `map`)*
* \[x\] `04-minage-complet.mdx` — Minage Complet *(Layout : `guide`)*
* \[x\] `05-raffinage-et-vente.mdx` — Raffinage & Vente *(Layout : `dashboard`)*
* \[x\] `06-salvage-et-recyclage.mdx` — Salvage & Recyclage *(Layout : `guide`)*

### `06-combat/` — 06. Combat Spatial & Tactiques *(Thème : `red`)*

* \[x\] `01-bases-du-dogfight.mdx` — Bases du Dogfight *(Layout : `guide`)*
* \[x\] `02-missiles-et-tourelles.mdx` — Missiles & Tourelles *(Layout : `blueprint`)*
* \[x\] `03-bounty-hunting-pve.mdx` — Bounty Hunting PvE *(Layout : `guide`)*

### `07-endgame/` — 07. Endgame, Groupe & Optimisation

* \[x\] `01-meta-rentabilite-auec.mdx` — Méta Rentabilité aUEC/h *(Thème : `emerald` | Layout : `guide`)*
* \[x\] `02-zones-contestees-et-pvp.mdx` — Zones Contestées & PvP *(Thème : `red` | Layout : `guide`)*
* \[x\] `03-evenements-dynamiques.mdx` — Événements Dynamiques *(Thème : `amber` | Layout : `guide`)*
* \[x\] `04-piraterie-et-contre-piraterie.mdx` — Piraterie & Contre-Piraterie *(Thème : `red` | Layout : `guide`)*
* \[x\] `05-jeu-en-multicrew-et-org.mdx` — Multicrew & Organisations *(Thème : `amber` | Layout : `guide`)*

### `08-outils/` — 08. Outils, Checklists & Références *(Thème : `cyan`)*

* \[x\] `01-checklist-prevol.mdx` — Checklist Pré-vol *(Layout : `dashboard`)*
* \[x\] `02-resolution-bugs-courants.mdx` — Résolution des Bugs Courants *(Layout : `guide`)*
* \[x\] `03-glossaire-et-outils-externes.mdx` — Glossaire & Outils Externes *(Layout : `dashboard`)*