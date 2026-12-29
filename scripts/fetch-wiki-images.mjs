#!/usr/bin/env node
/**
 * Interroge l'API MediaWiki de starcitizen.tools pour télécharger localement
 * dans public/images/ des visuels HD destinés aux bannières du guide.
 *
 * Chaque image téléchargée est validée (HTTP, Content-Type, magic bytes,
 * marqueur de fin et dimensions binaires réelles) avant d'être enregistrée.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'images');
const MANIFEST_PATH = path.join(OUTPUT_DIR, 'manifest.json');

const WIKI_API = 'https://starcitizen.tools/api.php';
const USER_AGENT = 'GuideStarCitizen-BannerFetcher/1.0 (https://starcitizen.tools; local-astro-guide)';

const MIN_WIDTH = 1280;
const MIN_HEIGHT = 720;
const MIN_BYTES = 25 * 1024; // 25 Ko minimum
const MAX_BYTES = 18 * 1024 * 1024; // 18 Mo maximum

// Mots-clés à éviter pour les bannières (icônes, schémas, cartes, WIP ISC, livrées isolées...)
const EXCLUDE_TITLE_RE =
  /(icon|logo|holo|map|badge|poster|blueprint|diagram|chart|schematic|hud|avatar|portrait|thumb|wireframe|silhouette|symbol|flag|ui_|menu|screen_?shot_?ui|paint|livery|store|brochure|concept_?art_?sketch|isc\d+|whitebox|greybox|wip|debug)/i;

/**
 * Définition des visuels HD à récupérer pour les bannières du guide.
 */
const BANNER_TARGETS = [
  {
    id: 'starter-avenger-titan',
    category: 'Vaisseaux starters',
    label: 'Aegis Avenger Titan — Vaisseau Starter polyvalent',
    queries: [
      'Avenger Titan flight',
      'Avenger Titan landed',
      'Avenger Titan',
    ],
  },
  {
    id: 'starter-cutter',
    category: 'Vaisseaux starters',
    label: 'Drake Cutter — Vaisseau Starter exploration',
    queries: [
      'Drake Cutter flight',
      'Cutter landed',
      'Mustang Alpha flight',
      'Aurora MR flight',
    ],
  },
  {
    id: 'stanton',
    category: 'Stanton',
    label: 'Système Stanton — Horizon planétaire',
    queries: [
      'New Babbage skyline',
      'MicroTech planet orbit',
      'Area18 ArcCorp skyline',
      'Lorville Hurston skyline',
    ],
  },
  {
    id: 'pyro',
    category: 'Pyro',
    label: 'Système Pyro — Secteur sans loi',
    queries: [
      'Pyro III',
      'Pyro system planet',
      'Ruin Station Pyro',
      'Pyro jump point',
    ],
  },
  {
    id: 'minage',
    category: 'Minage',
    label: 'Minage — MISC Prospector & extraction minière',
    queries: [
      'Prospector mining laser',
      'MISC Prospector mining',
      'Argo MOLE mining',
      'Prospector',
    ],
  },
  {
    id: 'combat',
    category: 'Combat',
    label: 'Combat spatial — Dogfight & chasseurs',
    queries: [
      'Gladius combat',
      'F7C Hornet space',
      'Aegis Gladius flight',
      'Arrow dogfight',
    ],
  },
];

/**
 * Pause légère entre les requêtes pour rester respectueux envers l'API MediaWiki.
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Interroge l'API MediaWiki de starcitizen.tools sur l'espace de noms Fichier (ns=6).
 */
async function searchWikiFiles(query, limit = 20) {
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

  const url = `${WIKI_API}?${params.toString()}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} lors de la requête MediaWiki ("${query}")`);
  }

  const data = await res.json();
  const pages = Object.values(data?.query?.pages ?? {});

  return pages
    .map((page) => {
      const info = page.imageinfo?.[0];
      if (!info) return null;
      return {
        title: page.title,
        url: info.url,
        descriptionUrl: info.descriptionurl,
        mime: info.mime,
        size: info.size,
        width: info.width,
        height: info.height,
      };
    })
    .filter(Boolean);
}

/**
 * Filtre et classe les candidats pour privilégier des bannières HD 16:9 propres.
 */
function scoreCandidate(item, usedUrls) {
  if (!item?.url || usedUrls.has(item.url)) return -1;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(item.mime)) return -1;
  if (EXCLUDE_TITLE_RE.test(item.title)) return -1;
  if (!item.width || !item.height) return -1;
  if (item.width < MIN_WIDTH || item.height < MIN_HEIGHT) return -1;
  if (item.size < MIN_BYTES || item.size > MAX_BYTES) return -1;

  const ratio = item.width / item.height;
  // Format paysage adapté à une bannière (entre 4:3 élargi et ultrawide)
  if (ratio < 1.4 || ratio > 2.5) return -1;

  let score = 0;

  // Proximité du ratio 16:9 (1.777...)
  const ratioDiff = Math.abs(ratio - 16 / 9);
  score += Math.max(0, 40 - ratioDiff * 60);

  // Bonus résolution HD / 2K / 4K
  if (item.width >= 1920) score += 25;
  if (item.width >= 2560) score += 10;

  // Préférence JPEG / WebP (plus légers que des PNG 4K de 12 Mo)
  if (item.mime === 'image/jpeg' || item.mime === 'image/webp') score += 15;
  if (item.size <= 3 * 1024 * 1024) score += 10;

  // Petit malus si le titre mentionne "squashed" ou "crop"
  if (/(squashed|crop|wip|old)/i.test(item.title)) score -= 15;

  return score;
}

/**
 * Lit les dimensions réelles dans l'en-tête binaire (JPEG, PNG ou WebP)
 * et vérifie les magic bytes + intégrité de structure.
 */
function validateImageBuffer(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < MIN_BYTES) {
    return { valid: false, reason: `Taille insuffisante (${buf?.length ?? 0} octets)` };
  }

  // --- PNG ---
  if (
    buf.length >= 24 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    const hasIend = buf.lastIndexOf(Buffer.from('IEND')) !== -1;
    if (!hasIend) {
      return { valid: false, reason: 'PNG tronqué (chunk IEND introuvable)' };
    }
    return { valid: true, format: 'png', ext: '.png', mime: 'image/png', width, height };
  }

  // --- JPEG ---
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    // Vérifier la présence du marqueur EOI (FF D9) près de la fin
    const tail = buf.subarray(Math.max(0, buf.length - 64));
    let hasEoi = false;
    for (let i = tail.length - 2; i >= 0; i--) {
      if (tail[i] === 0xff && tail[i + 1] === 0xd9) {
        hasEoi = true;
        break;
      }
    }
    if (!hasEoi) {
      return { valid: false, reason: 'JPEG tronqué (marqueur EOI FF D9 introuvable)' };
    }

    // Extraire les dimensions depuis un marqueur SOF (SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15)
    let offset = 2;
    let width = 0;
    let height = 0;
    while (offset + 4 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      while (offset < buf.length && buf[offset] === 0xff) offset++;
      if (offset >= buf.length) break;

      const marker = buf[offset++];
      // Marqueurs sans payload
      if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        continue;
      }
      if (offset + 2 > buf.length) break;
      const segmentLength = buf.readUInt16BE(offset);
      if (segmentLength < 2 || offset + segmentLength > buf.length) break;

      const isSof =
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf);

      if (isSof && offset + 7 <= buf.length) {
        height = buf.readUInt16BE(offset + 3);
        width = buf.readUInt16BE(offset + 5);
        break;
      }
      offset += segmentLength;
    }

    if (!width || !height) {
      return { valid: false, reason: 'Dimensions JPEG illisibles dans les marqueurs SOF' };
    }
    return { valid: true, format: 'jpeg', ext: '.jpg', mime: 'image/jpeg', width, height };
  }

  // --- WebP ---
  if (
    buf.length >= 30 &&
    buf.toString('ascii', 0, 4) === 'RIFF' &&
    buf.toString('ascii', 8, 12) === 'WEBP'
  ) {
    const chunkHeader = buf.toString('ascii', 12, 16);
    let width = 0;
    let height = 0;

    if (chunkHeader === 'VP8 ' && buf.length >= 30) {
      width = buf.readUInt16LE(26) & 0x3fff;
      height = buf.readUInt16LE(28) & 0x3fff;
    } else if (chunkHeader === 'VP8L' && buf.length >= 25) {
      const bits = buf.readUInt32LE(21);
      width = (bits & 0x3fff) + 1;
      height = ((bits >> 14) & 0x3fff) + 1;
    } else if (chunkHeader === 'VP8X' && buf.length >= 30) {
      width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
      height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    }

    if (!width || !height) {
      return { valid: false, reason: 'Dimensions WebP illisibles' };
    }
    return { valid: true, format: 'webp', ext: '.webp', mime: 'image/webp', width, height };
  }

  // Vérifier si c'est une page HTML d'erreur (Cloudflare, 404, etc.)
  const headText = buf.subarray(0, 64).toString('utf8').trim();
  if (/^<(!doctype|html|xml|svg)/i.test(headText)) {
    return { valid: false, reason: 'Contenu HTML/XML reçu au lieu d’une image binaire' };
  }

  return { valid: false, reason: 'Signature binaire (magic bytes) non reconnue' };
}

/**
 * Télécharge une URL et vérifie strictement qu'il s'agit d'une image HD valide.
 */
async function downloadAndValidate(candidate) {
  const res = await fetch(candidate.url, {
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'image/avif,image/webp,image/png,image/jpeg,*/*;q=0.8',
    },
  });

  if (!res.ok) {
    return { ok: false, reason: `HTTP ${res.status}` };
  }

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.toLowerCase().startsWith('image/')) {
    return { ok: false, reason: `Content-Type invalide : ${contentType}` };
  }

  const arrayBuffer = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const check = validateImageBuffer(buffer);
  if (!check.valid) {
    return { ok: false, reason: check.reason };
  }

  if (check.width < MIN_WIDTH || check.height < MIN_HEIGHT) {
    return {
      ok: false,
      reason: `Résolution réelle insuffisante (${check.width}x${check.height})`,
    };
  }

  return { ok: true, buffer, check };
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  console.log('=== Récupération des bannières HD via starcitizen.tools (API MediaWiki) ===\n');

  const usedUrls = new Set();
  const manifest = [];
  let failures = 0;

  for (const target of BANNER_TARGETS) {
    console.log(`[${target.category}] Recherche pour "${target.id}"...`);

    const pool = new Map();
    for (const query of target.queries) {
      try {
        const results = await searchWikiFiles(query, 20);
        for (const item of results) {
          const score = scoreCandidate(item, usedUrls);
          if (score > 0 && (!pool.has(item.url) || pool.get(item.url).score < score)) {
            pool.set(item.url, { ...item, score, matchedQuery: query });
          }
        }
        await sleep(250);
      } catch (err) {
        console.warn(`  ! Requête "${query}" échouée : ${err.message}`);
      }
    }

    const ranked = [...pool.values()].sort((a, b) => b.score - a.score);
    if (ranked.length === 0) {
      console.error(`  ✗ Aucun candidat HD valide trouvé pour ${target.id}\n`);
      failures++;
      continue;
    }

    let saved = false;
    for (const candidate of ranked.slice(0, 5)) {
      console.log(
        `  → Test : ${candidate.title} (${candidate.width}x${candidate.height}, ${Math.round(candidate.size / 1024)} Ko)`
      );
      try {
        const result = await downloadAndValidate(candidate);
        if (!result.ok) {
          console.warn(`    ✗ Rejeté : ${result.reason}`);
          continue;
        }

        const filename = `banner-${target.id}${result.check.ext}`;
        const destPath = path.join(OUTPUT_DIR, filename);
        const tmpPath = `${destPath}.tmp`;

        await fs.writeFile(tmpPath, result.buffer);
        // Re-vérification sur disque avant promotion finale
        const diskBuf = await fs.readFile(tmpPath);
        const diskCheck = validateImageBuffer(diskBuf);
        if (!diskCheck.valid) {
          await fs.unlink(tmpPath).catch(() => {});
          console.warn(`    ✗ Rejeté après écriture : ${diskCheck.reason}`);
          continue;
        }

        await fs.rename(tmpPath, destPath);
        usedUrls.add(candidate.url);

        const sizeKb = Math.round(diskBuf.length / 1024);
        console.log(
          `    ✓ Validé et enregistré : public/images/${filename} (${diskCheck.format.toUpperCase()} ${diskCheck.width}x${diskCheck.height}, ${sizeKb} Ko)\n`
        );

        manifest.push({
          id: target.id,
          category: target.category,
          label: target.label,
          file: `/images/${filename}`,
          format: diskCheck.format,
          mime: diskCheck.mime,
          width: diskCheck.width,
          height: diskCheck.height,
          bytes: diskBuf.length,
          sourceTitle: candidate.title,
          sourceUrl: candidate.descriptionUrl || candidate.url,
          validated: true,
        });

        saved = true;
        break;
      } catch (err) {
        console.warn(`    ✗ Erreur téléchargement : ${err.message}`);
      }
    }

    if (!saved) {
      console.error(`  ✗ Échec complet pour ${target.id}\n`);
      failures++;
    }
  }

  await fs.writeFile(
    MANIFEST_PATH,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        source: 'https://starcitizen.tools (MediaWiki API)',
        count: manifest.length,
        images: manifest,
      },
      null,
      2
    ) + '\n',
    'utf8'
  );

  console.log(`=== Terminé : ${manifest.length}/${BANNER_TARGETS.length} images HD validées ===`);
  console.log(`Manifeste écrit dans : public/images/manifest.json`);

  if (failures > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Erreur fatale :', err);
  process.exit(1);
});
