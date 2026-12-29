# RÈGLES DE RÉDACTION & CAHIER DES CHARGES DE LA PAGE PILOTE

## 1. Structure type d'une fiche `.mdx`

Chaque fiche dans `src/content/guides/` utilise ce frontmatter standard :

```yaml
---
title: "05 — Décollage, Vol & Atterrissage"
description: "Maîtriser les procédures de vol, les Master Modes (SCM/NAV) et le saut quantique."
section: "01-debuter"
theme: "cyan"          # cyan | emerald | amber | red
layoutType: "guide"    # guide | blueprint | map | dashboard
badges:
  - { label: "DÉBUTANT", type: "info" }
  - { label: "TOUS SYSTÈMES", type: "info" }
  - { label: "ESSENTIEL", type: "profit" }
---
```

Règles éditoriales :

* **Clair et scannable :** Paragraphes courts, grilles de cartes (`<HudCard>`), tableaux larges lisibles, raccourcis systématiquement balisés avec `<Keybind />`.
* **Visuels harmonisés :** Tous les schémas SVG utilisent les variables CSS du thème (`var(--hud-accent)`, `var(--hud-amber)`, `var(--hud-surface)`).

---

## 2. Cahier des charges : Page d'Accueil (`src/pages/index.astro`)

* **Hero Banner plein écran :** Fond spatial sombre, titre `"GUIDE DE DÉMARRAGE RAPIDE & PROGRESSION"`, sous-titre orienté mémo A→Z, badges de patch, et 3 boutons d'accès direct (`1. Premier décollage`, `2. Gagner ses premiers aUEC`, `3. Les Master Modes`).
* **Ligne d'accès rapide (2 colonnes) :** Un bloc résumé des modes de vol / raccourcis essentiels + un bloc `<HudAlert type="danger">` d'alerte secteur (ex: Pyro).
* **Grille de navigation Bento :** Cartes biseautées cliquables vers les 8 grands piliers du guide.
* **Tableau tactique d'aperçu :** Tableau pleine largeur présentant 5 vaisseaux accessibles (Avenger Titan, Cutlass Black, Constellation Taurus, Prospector, Vulture) avec colonnes larges et badges de statut.

---

## 3. Cahier des charges : Page Pilote (`01-debuter/05-decollage-vol-et-atterrissage.mdx`)

Cette page utilise le **Layout Type 1 (`guide`)** et sert de référence pour le reste du projet :

1. **En-tête Hero :** Titre, description, fil d'Ariane (`01. DÉMARRAGE & BASES > 05. DÉCOLLAGE, VOL & ATTERRISSAGE`), badges de statut.
2. **Schéma SVG plein largeur — Cycle de Vol :**
   * Schéma vectoriel horizontal HUD (cyan/ambre) illustrant les 6 étapes : `01. Hangar & ATC (Alt+N)` → `02. Décollage SCM (Espace)` → `03. Transition NAV (B)` → `04. Saut Quantique (Clic G)` → `05. Approche SCM (B)` → `06. Atterrissage (N + ATC)`.
3. **Grille 2 colonnes — Master Modes (SCM vs NAV) :**
   * Carte gauche (bordure cyan) : **Mode SCM (Combat & Manœuvres)** — vitesse limitée, armes et boucliers 100 % actifs, agilité maximale.
   * Carte droite (bordure ambre) : **Mode NAV (Voyage & Quantique)** — vitesse maximale, armes/boucliers désactivés, calibration Quantum Drive, maintien `<Keybind keys={["B"]} />`.
4. **Bloc Raccourcis de Vol Indispensables :**
   * Grille propre à 3 colonnes listant les touches clés avec `<Keybind />` : `Alt+N` (ATC), `R` / `U` (Flight Ready / Alimentation), `I` (Moteurs), `N` (Train), `B` (Master Modes), `C` (Cruise Control), `Espace / Ctrl` (Strafe vertical), `K` (VTOL).
5. **Encart d'alerte (`<HudAlert type="warn">`) :** Rappel sur la limite de vitesse en hangar et le risque de perte de boucliers en passant en mode NAV.
6. **Checklist Interactive (`<Checklist />`) :**
   * `id="checklist-decollage"`, titre `"Checklist Interactive de Pré-Vol"`, 6 étapes cochables avec indicateur de progression.