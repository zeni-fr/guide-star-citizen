# DESIGN SYSTEM — MOBIGLAS FULL-WIDTH (OPTION A)

L'interface reproduit un **compagnon de cockpit mobiGlas plein écran** (sans barre latérale de documentation à 3 colonnes). Priorité absolue à l'immersion HUD et à la lisibilité sur grand écran.

---

## 1. Canvas & Header Global

* **Conteneur principal :** `max-w-[1600px] mx-auto px-6 py-6`. Aucune sidebar fixe permanente.
* **Header mobiGlas (fixe en haut) :**
  * **Gauche :** Logo + `COMPAGNON STAR CITIZEN // MOBI_OS v4.1`.
  * **Centre :** Onglets horizontaux translucides (`DÉBUTER`, `UNIVERS`, `VAISSEAUX`, `MÉTIERS`, `COMBAT & ENDGAME`, `OUTILS & CHECKLISTS`) avec bordure inférieure lumineuse sur l'onglet actif.
  * **Droite :** Champ de recherche `[ Rechercher... Ctrl+K ]` + badge de statut `SYS: ONLINE // 4.x-LIVE // STANTON`.

---

## 2. Variables CSS Globales (`src/styles/mobiglas.css`)

```css
:root {
  --hud-bg: #060A12;
  --hud-surface: rgba(12, 22, 38, 0.85);
  --hud-surface-hover: #13233B;
  --hud-border: rgba(56, 189, 248, 0.25);

  /* Accent par défaut : Cyan mobiGlas */
  --hud-accent: #38BDF8;
  --hud-accent-glow: rgba(56, 189, 248, 0.25);

  /* Couleurs sémantiques */
  --hud-amber: #F59E0B;
  --hud-danger: #EF4444;
  --hud-success: #10B981;

  /* Texte */
  --hud-text: #E2E8F0;
  --hud-text-muted: #94A3B8;
}
```

### Thèmes contextuels (`data-hud-theme` sur `<body>`)

* `cyan` (Défaut) : `--hud-accent: #38BDF8`
* `emerald` (Métiers / Rentabilité) : `--hud-accent: #10B981`
* `amber` (Survie / Événements) : `--hud-accent: #F59E0B`
* `red` (Combat / Pyro / CrimeStat / PvP) : `--hud-accent: #EF4444`

---

## 3. Typographie & Détails Visuels

* **Polices :** `Chakra Petch` (titres majuscules espacés), `Inter` (texte principal), `JetBrains Mono` (touches, prix aUEC, distances, tags techniques).
* **Arrière-plan :** Grille tactique très fine (lignes ou points à 2–3 % d'opacité) sur `#060A12`.
* **Coins biseautés (`clip-path`) :**

  ```css
  .hud-chamfer {
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
  }
  ```
* **Tableaux tactiques :** Pleine largeur (`w-full`), jamais compressés, cellules avec `whitespace-nowrap` sur les chiffres/prix (`1 358 280 aUEC`), badges de statut colorés dans la dernière colonne.

---

## 4. Les 4 Modèles d'Affichage (Layouts)

1. **Type 1 : Guide & Vol (`guide`)**
   * Hero Banner plein écran (`h-[260px]`) avec titre, badges et boutons d'accès rapide.
   * Grille Bento (`grid-cols-1 md:grid-cols-12 gap-6`) combinant cartes d'explication, schémas SVG larges, encarts d'alerte biseautés et grands tableaux comparatifs.
2. **Type 2 : Schéma Technique & Blueprint (`blueprint`)**
   * Disposition Split **60 % gauche / 40 % droite** : grand cadre blueprint SVG vectoriel annoté à gauche + fiche de specs avec barres de progression segmentées et slots de composants à droite.
   * Ligne de 3 cartes en bas (Points forts / Points faibles / Build recommandé).
3. **Type 3 : Cartographie & Navigation (`map`)**
   * Disposition Split **65 % gauche / 35 % droite** : carte orbitale SVG vectorielle (planètes, lunes, stations L1, routes en pointillé) à gauche + panneau latéral de planification (trajet, carburant, alerte sécurité) à droite.
   * Ligne de 4 cartes synthétiques en bas.
4. **Type 4 : Tableau de Bord & Outils (`dashboard`)**
   * Grille modulaire de 6 widgets interactifs (calculateur de fret, suivi de raffinage, flux Comm-Link, checklist interactive avec progression %, grille de raccourcis rapides, statut pilote).

---

## 5. Composants Réutilisables (`src/components/`)

* **`HudCard.astro`** : Panneau translucide biseauté avec titre technique optionnel (`SEC_01 // FLIGHT_OPS`).
* **`Keybind.astro`** : `keys={["Alt", "N"]}` — Touches clavier style physique en `JetBrains Mono` avec bordure inférieure cyan.
* **`HudBadge.astro`** : `type="info" | "warn" | "danger" | "profit"`, `label="..."` — Badge anguleux monospace.
* **`HudAlert.astro`** : `type="info" | "warn" | "danger"`, `title="..."` — Encart d'alerte biseauté avec bordure colorée.
* **`Checklist.astro`** : `id="..."`, `title="..."`, `items={[...]}` — Cases à cocher persistantes (`localStorage`), indicateur de pourcentage et bouton de réinitialisation.