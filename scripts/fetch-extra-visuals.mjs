#!/usr/bin/env node
/**
 * Télécharge de nouveaux visuels HD Star Citizen depuis l'API MediaWiki de starcitizen.tools
 * et les convertit en WebP optimisés (<= 1400px, qualité 80) dans public/images/.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'images');

const WIKI_API = 'https://starcitizen.tools/api.php';
const USER_AGENT = 'GuideStarCitizen-VisualEnricher/1.0 (https://starcitizen.tools; local-astro-guide)';

const EXCLUDE_TITLE_RE =
  /(icon|logo|holo|map|badge|poster|blueprint|diagram|chart|schematic|avatar|portrait|thumb|wireframe|silhouette|symbol|flag|ui_|menu|paint|livery|store|brochure|sketch|isc\d+|whitebox|greybox|wip|debug|render_white)/i;

const TARGETS = [
  { file: 'img-benny-henge.webp', queries: ['Benny Henge', 'Big Bennys Yela', 'Yela asteroid belt'] },
  { file: 'img-javelin-wreck.webp', queries: ['Javelin wreck Daymar', 'Javelin Daymar', 'Daymar wreck'] },
  { file: 'img-ghost-hollow.webp', queries: ['Ghost Hollow microTech', 'Ghost Hollow', 'Reclaimer wreck'] },
  { file: 'img-microtech-river.webp', queries: ['microTech river', 'microTech forest', 'microTech landscape'] },
  { file: 'img-contested-zone.webp', queries: ['Contested Zone Pyro', 'Checkmate Station Pyro', 'Pyro station interior'] },
  { file: 'img-exec-hangar.webp', queries: ['Executive Hangar Pyro', 'PYAM Pyro', 'Orbituary station'] },
  { file: 'img-delamar-asteroid.webp', queries: ['Delamar asteroid', 'Delamar Nyx', 'Delamar'] },
  { file: 'img-levski-market.webp', queries: ['Levski Grand Barter', 'Levski interior', 'Levski bazaar'] },
  { file: 'img-nyx-system.webp', queries: ['Nyx system', 'Glaciem Ring Nyx', 'Levski space'] },
  { file: 'img-cockpit-mfd.webp', queries: ['cockpit MFD Star Citizen', 'Gladius cockpit', 'Avenger cockpit'] },
  { file: 'img-engineering-fuse.webp', queries: ['engineering Star Citizen', 'ship relay fuse', 'ship interior reactor'] },
  { file: 'img-quantum-travel.webp', queries: ['Quantum travel Star Citizen', 'Quantum jump', 'Quantum drive effect'] },
  { file: 'img-hangar-personal.webp', queries: ['Self-Land hangar', 'Aeroview hangar', 'Revel York hangar'] },
  { file: 'img-asop-terminal.webp', queries: ['ASOP terminal', 'fleet manager terminal', 'spaceport lobby'] },
  { file: 'img-freight-elevator.webp', queries: ['freight elevator Star Citizen', 'cargo hangar loading', 'SCU cargo boxes'] },
  { file: 'img-crafting-fabricator.webp', queries: ['crafting Star Citizen', 'industrial workshop station', 'refinery interior'] },
  { file: 'img-bunker-fps.webp', queries: ['Underground facility bunker', 'Hurston bunker FPS', 'distribution center interior'] },
  { file: 'img-refinery-deck.webp', queries: ['Refinery deck', 'CRU-L1 refinery', 'refinery terminal'] },
  { file: 'img-salvage-beam.webp', queries: ['Vulture salvage hull scraping', 'Drake Vulture salvage', 'Reclaimer salvage'] },
  { file: 'img-mining-laser.webp', queries: ['Prospector mining laser', 'Argo MOLE mining', 'asteroid mining Star Citizen'] },
  { file: 'img-dogfight-space.webp', queries: ['F7A Hornet combat', 'Gladius dogfight', 'space combat laser'] },
  { file: 'img-missile-launch.webp', queries: ['Eclipse torpedo', 'Retaliator torpedo', 'missile launch Star Citizen'] },
  { file: 'img-piracy-interdiction.webp', queries: ['RSI Mantis quantum snare', 'Cutlass Blue', 'pirate Drake Corsair'] },
  { file: 'img-medical-bed.webp', queries: ['medical clinic Star Citizen', 'Apollo Medivac', 'Cutlass Red medical'] },
  { file: 'img-eva-spacewalk.webp', queries: ['EVA spacewalk Star Citizen', 'zero-G EVA', 'astronaut space Star Citizen'] },
  { file: 'img-armor-loadout.webp', queries: ['ADP armor Star Citizen', 'armor shop Star Citizen', 'FPS weapons Star Citizen'] },
  { file: 'img-siege-orison.webp', queries: ['Siege of Orison', 'Orison platforms Crusader', 'Orison shuttle'] },
  { file: 'img-caterpillar-cargo.webp', queries: ['Drake Caterpillar cargo', 'Hull A cargo', 'Freelancer MAX cargo'] },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function searchWikiFiles(query, limit = 18) {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    generator: 'search',
    gsrnamespace: '6',
    gsrlimit: String(limit),
    gsrsearch: query,
    prop: 'imageinfo',
    iiprop: 'url|mime|size|dimensions',
  });
  const res = await fetch(`${WIKI_API}?${params.toString()}`, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for "${query}"`);
  const data = await res.json();
  return Object.values(data?.query?.pages ?? {})
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info) return null;
      return {
        title: p.title,
        url: info.url,
        mime: info.mime,
        size: info.size,
        width: info.width,
        height: info.height,
      };
    })
    .filter(Boolean);
}

function scoreCandidate(item, usedUrls) {
  if (!item?.url || usedUrls.has(item.url)) return -1;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(item.mime)) return -1;
  if (EXCLUDE_TITLE_RE.test(item.title)) return -1;
  if (!item.width || !item.height) return -1;
  if (item.width < 960 || item.height < 540) return -1;
  if (item.size < 20 * 1024 || item.size > 20 * 1024 * 1024) return -1;

  const ratio = item.width / item.height;
  if (ratio < 1.33 || ratio > 2.5) return -1;

  let score = Math.max(0, 40 - Math.abs(ratio - 16 / 9) * 55);
  if (item.width >= 1600) score += 25;
  else if (item.width >= 1280) score += 15;
  if (item.mime === 'image/jpeg' || item.mime === 'image/webp') score += 10;
  if (/(crop|squashed|old)/i.test(item.title)) score -= 12;
  return score;
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  const usedUrls = new Set();
  const downloaded = [];
  const failed = [];

  for (const target of TARGETS) {
    const outPath = path.join(OUTPUT_DIR, target.file);
    try {
      await fs.access(outPath);
      console.log(`[SKIP] ${target.file} existe déjà`);
      continue;
    } catch {}

    let best = null;
    for (const q of target.queries) {
      try {
        const items = await searchWikiFiles(q);
        for (const item of items) {
          const s = scoreCandidate(item, usedUrls);
          if (s > (best?.score ?? -1)) {
            best = { ...item, score: s, query: q };
          }
        }
        if (best && best.score >= 55) break;
      } catch (err) {
        console.warn(`  [WARN] "${q}": ${err.message}`);
      }
      await sleep(180);
    }

    if (!best) {
      console.log(`[MISS] ${target.file}`);
      failed.push(target.file);
      continue;
    }

    try {
      const res = await fetch(best.url, { headers: { 'User-Agent': USER_AGENT } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const outBuf = await sharp(buf)
        .resize({ width: 1280, height: 720, fit: 'cover', position: 'centre', withoutEnlargement: true })
        .webp({ quality: 80, effort: 5 })
        .toBuffer();

      await fs.writeFile(outPath, outBuf);
      usedUrls.add(best.url);
      const kb = (outBuf.length / 1024).toFixed(1);
      console.log(`[OK] ${target.file} (${kb} Ko) <- ${best.title}`);
      downloaded.push({ file: target.file, kb: Number(kb), source: best.title });
    } catch (err) {
      console.warn(`[ERR] ${target.file}: ${err.message}`);
      failed.push(target.file);
    }
    await sleep(200);
  }

  console.log(`\n=== RÉSUMÉ ===`);
  console.log(`Téléchargées : ${downloaded.length} | Échecs : ${failed.length}`);
  if (failed.length) console.log(`Manquantes : ${failed.join(', ')}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
