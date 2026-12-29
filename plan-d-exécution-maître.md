# PLAN D'EXÉCUTION MAÎTRE — COMPAGNON WEB STAR CITIZEN

Ce document est le point d'entrée principal pour l'agent IA (Antigravity). Avant toute action, lire les fichiers de spécifications associés dans l'ordre :

1. `01_ARCHITECTURE_ARBORESCENCE.md` — Structure Astro + Tailwind (sans Starlight) et liste des 36 pages.
2. `02_DESIGN_SYSTEM_MOBIGLAS.md` — Charte graphique "mobiGlas Full-Width", 4 modèles de layouts, variables CSS et composants.
3. `03_REGLES_REDACTION_ET_PILOTE.md` — Modèle de page MDX, règles éditoriales, page d'accueil et cahier des charges de la page pilote.

---

## RÈGLES GÉNÉRALES POUR L'AGENT

* **Langue :** 100 % Français (interface, titres, contenus, commentaires de code).
* **Stack technique :** **Astro pur + Tailwind CSS + MDX** (100 % local, gratuit, aucune API payante). **NE PAS utiliser Astro Starlight** ni de layout à 3 colonnes.
* **Format d'affichage :** Plein écran large (`max-w-[1600px] mx-auto`), barre de navigation horizontale en haut (façon onglets mobiGlas), grilles modulaires (Bento / Split).
* **Gestion par phases :** Ne jamais sauter d'étape. Attendre la validation de l'utilisateur à la fin de la Phase 2 avant de rédiger les 35 autres fiches.
* **Vérification :** Après chaque phase, lancer `npm run dev` et vérifier qu'il n'y a aucune erreur de build.

---

## PHASES DU PROJET

### Phase 1 : Initialisation, Layout mobiGlas & Composants UI

* \[ \] Initialiser un projet **Astro + Tailwind CSS + `@astrojs/mdx`** (sans Starlight).
* \[ \] Créer le layout principal `src/layouts/MobiglasLayout.astro` avec :
  * Header horizontal fixe (`COMPAGNON STAR CITIZEN // MOBI_OS v4.1`, onglets de navigation, recherche `Ctrl+K`, badge télémétrie `SYS: ONLINE`).
  * Support des thèmes contextuels via attribut `data-hud-theme="cyan" | "emerald" | "amber" | "red"`.
  * Conteneur principal large (`max-w-[1600px] mx-auto px-6 py-6`).
* \[ \] Créer `src/styles/mobiglas.css` selon `02_DESIGN_SYSTEM_MOBIGLAS.md` (fond `#060A12`, grille tactique subtile, panneaux translucides, coins biseautés `clip-path`, polices `Chakra Petch`, `Inter`, `JetBrains Mono`).
* \[ \] Créer les composants réutilisables dans `src/components/` :
  * `HudCard.astro` (conteneur biseauté)
  * `Keybind.astro` (touches clavier HUD)
  * `HudBadge.astro` (badges de statut)
  * `Checklist.astro` (checklist interactive avec `localStorage`)
  * `HudAlert.astro` (encarts d'alerte Info / Attention / Danger)

---

### Phase 2 : Squelette des 36 Fiches, Page d'Accueil & Page Pilote

* \[ \] Configurer la Content Collection `src/content/config.ts` pour les fiches `.mdx` (frontmatter : `title`, `description`, `section`, `theme`, `layoutType`, `badges`).
* \[ \] Générer l'ensemble des 36 fichiers `.mdx` définis dans `01_ARCHITECTURE_ARBORESCENCE.md` (coquilles vides avec leur frontmatter et `"*Fiche en cours de rédaction.*"` pour les 35 pages non pilotes).
* \[ \] Créer la page d'accueil `src/pages/index.astro` (Hub modulaire plein écran avec Hero Banner spatial + dalles Bento vers les sections).
* \[ \] Rédiger intégralement la **Page Pilote** `src/content/guides/01-debuter/05-decollage-vol-et-atterrissage.mdx` selon `03_REGLES_REDACTION_ET_PILOTE.md` (Type 1 : Guide & Vol, schéma SVG, comparatif SCM/NAV, tableau large, checklist).
* \[ \] Lancer le serveur de dev (`npm run dev`) et **attendre la validation visuelle de l'utilisateur**.

---

### Phase 3 : Production des Contenus (Itérative)

* \[ \] Remplir les fiches par lots de 2 à 3 pages à la demande de l'utilisateur, en choisissant le bon modèle d'affichage parmi les 4 layouts validés (Guide & Vol, Blueprint Vaisseau, Cartographie, Dashboard Outils).
* \[ \] Mettre à jour les cases `[x]` dans `01_ARCHITECTURE_ARBORESCENCE.md` au fur et à mesure de l'avancement.