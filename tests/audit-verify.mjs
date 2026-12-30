#!/usr/bin/env node
/**
 * Black-box acceptance & regression verification suite for Compagnon Star Citizen.
 * Covers Requirements R1–R6 and all acceptance criteria from ORIGINAL_REQUEST.md & SPEC.md.
 *
 * Usage:
 *   node tests/audit-verify.mjs              # Full suite (GH Pages build + Standard build + Static + Servers + Headless Browser)
 *   node tests/audit-verify.mjs --skip-build # Skip rebuild steps (runs static, server, and browser checks on existing dist/)
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import net from 'node:net';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SRC_DIR = path.join(ROOT_DIR, 'src');

const SKIP_BUILD = process.argv.includes('--skip-build');

// ---------------------------------------------------------------------------
// Legacy 41 slugs -> New clean slugs (SPEC.md R5)
// ---------------------------------------------------------------------------
const LEGACY_SLUG_MAP = {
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

const NEW_DOC_SLUGS = Object.values(LEGACY_SLUG_MAP);

// ---------------------------------------------------------------------------
// Test runner helpers
// ---------------------------------------------------------------------------
const results = [];

function pass(name, detail = '') {
  results.push({ status: 'PASS', name, detail });
  console.log(`  [PASS] ${name}${detail ? ` — ${detail}` : ''}`);
}

function fail(name, detail = '') {
  results.push({ status: 'FAIL', name, detail });
  console.error(`  [FAIL] ${name}${detail ? ` — ${detail}` : ''}`);
}

async function check(name, fn) {
  try {
    const detail = await fn();
    pass(name, typeof detail === 'string' ? detail : '');
  } catch (err) {
    fail(name, err instanceof Error ? err.message : String(err));
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

// ---------------------------------------------------------------------------
// Filesystem & HTML parsing helpers
// ---------------------------------------------------------------------------
function walkFiles(dir, extFilter = null) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop();
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (!extFilter || entry.name.toLowerCase().endsWith(extFilter)) {
        out.push(full);
      }
    }
  }
  return out;
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, '\u00A0')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function resolveDistTarget(urlPath, basePrefix = '') {
  let clean = urlPath.split('#')[0].split('?')[0];
  if (basePrefix && clean.startsWith(basePrefix)) {
    clean = clean.slice(basePrefix.length) || '/';
  }
  if (!clean.startsWith('/')) return null;
  let decoded;
  try {
    decoded = decodeURIComponent(clean);
  } catch {
    return null;
  }
  const rel = decoded.replace(/^\/+/, '');
  const candidate = path.join(DIST_DIR, rel);
  if (!candidate.startsWith(DIST_DIR)) return null;
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  const idx = path.join(candidate, 'index.html');
  if (fs.existsSync(idx) && fs.statSync(idx).isFile()) return idx;
  const htmlFile = `${candidate}.html`;
  if (fs.existsSync(htmlFile) && fs.statSync(htmlFile).isFile()) return htmlFile;
  return null;
}

function readPngDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  const sig = '89504e470d0a1a0a';
  assert(buf.length >= 24 && buf.subarray(0, 8).toString('hex') === sig, `${filePath} is not a valid PNG`);
  const chunkType = buf.subarray(12, 16).toString('ascii');
  assert(chunkType === 'IHDR', `${filePath} missing IHDR chunk`);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return { width, height };
}

function runCmdSync(cmdStr, extraEnv = {}) {
  const isWin = process.platform === 'win32';
  const res = isWin
    ? spawnSync('cmd.exe', ['/c', cmdStr], {
        cwd: ROOT_DIR,
        env: { ...process.env, ...extraEnv },
        encoding: 'utf8',
      })
    : spawnSync('sh', ['-c', cmdStr], {
        cwd: ROOT_DIR,
        env: { ...process.env, ...extraEnv },
        encoding: 'utf8',
      });
  return res;
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      srv.close(() => resolve(addr.port));
    });
  });
}

function killProcessTree(child) {
  if (!child || child.pid == null) return;
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    try {
      process.kill(-child.pid, 'SIGKILL');
    } catch {
      try {
        child.kill('SIGKILL');
      } catch {}
    }
  }
}

async function waitForHttp(url, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  let lastErr = null;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.status >= 200 && res.status < 500) return res;
    } catch (e) {
      lastErr = e;
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Timeout waiting for ${url}: ${lastErr?.message || 'no response'}`);
}

// ---------------------------------------------------------------------------
// Minimal Zero-Dependency Headless Browser CDP Client (Chrome / Edge)
// ---------------------------------------------------------------------------
function findBrowserBinary() {
  const candidates =
    process.platform === 'win32'
      ? [
          'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
          'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
          'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
          'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        ]
      : ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

class CdpSession {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    this.openPromise = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', (e) => reject(new Error(`CDP WebSocket error: ${e.message || 'unknown'}`)), {
        once: true,
      });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
      if (msg.id) {
        const entry = this.pending.get(msg.id);
        if (entry) {
          this.pending.delete(msg.id);
          if (msg.error) entry.reject(new Error(`CDP ${msg.error.code}: ${msg.error.message}`));
          else entry.resolve(msg.result);
        }
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }

  async connect() {
    await this.openPromise;
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      const desc = res.exceptionDetails.exception?.description || res.exceptionDetails.text || 'JS exception';
      throw new Error(`Browser eval error: ${desc}`);
    }
    return res.result?.value;
  }

  async navigate(url) {
    const navDone = new Promise((resolve) => {
      const start = Date.now();
      const checkLoad = () => {
        const idx = this.events.findIndex((e) => e.method === 'Page.loadEventFired');
        if (idx !== -1) {
          this.events.splice(0, idx + 1);
          resolve();
          return;
        }
        if (Date.now() - start > 15000) {
          resolve();
          return;
        }
        setTimeout(checkLoad, 50);
      };
      setTimeout(checkLoad, 50);
    });
    this.events.length = 0;
    await this.send('Page.navigate', { url });
    await navDone;
    await this.eval('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))');
  }

  async setViewport(width, height, mobile = false) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: mobile ? 2 : 1,
      mobile,
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {}
  }
}

async function launchHeadlessBrowser() {
  const bin = findBrowserBinary();
  if (!bin) throw new Error('No Chromium/Chrome/Edge binary found');
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sc-audit-cdp-'));
  const port = await getFreePort();

  const proc = spawn(
    bin,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-networking',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );

  let session = null;
  try {
    const listRes = await waitForHttp(`http://127.0.0.1:${port}/json/list`, 12000);
    const targets = await listRes.json();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    assert(pageTarget && pageTarget.webSocketDebuggerUrl, 'No CDP page target available');
    session = new CdpSession(pageTarget.webSocketDebuggerUrl);
    await session.connect();
    await session.send('Page.enable');
    await session.send('Runtime.enable');
  } catch (err) {
    killProcessTree(proc);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {}
    throw err;
  }

  return {
    bin,
    session,
    cleanup() {
      session?.close();
      killProcessTree(proc);
      setTimeout(() => {
        try {
          fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
        } catch {}
      }, 400);
    },
  };
}

// ---------------------------------------------------------------------------
// Main test execution
// ---------------------------------------------------------------------------
async function main() {
  console.log('=== Compagnon Star Citizen — Black-Box Audit Verification ===\n');

  // -------------------------------------------------------------------------
  // 1. Build & GitHub Pages base check
  // -------------------------------------------------------------------------
  console.log('[1/6] Build & GitHub Pages Base Checks');
  if (!SKIP_BUILD) {
    await check('GITHUB_PAGES=true build + fix-gh-pages-base.mjs', () => {
      const buildRes = runCmdSync('npm run build', { GITHUB_PAGES: 'true' });
      assert(buildRes.status === 0, `GH Pages build failed:\n${buildRes.stderr || buildRes.stdout}`);

      const fixRes = spawnSync(process.execPath, [path.join(ROOT_DIR, 'scripts/fix-gh-pages-base.mjs'), '/guide-star-citizen'], {
        cwd: ROOT_DIR,
        encoding: 'utf8',
      });
      assert(fixRes.status === 0, `fix-gh-pages-base.mjs failed:\n${fixRes.stderr || fixRes.stdout}`);

      const robotsPath = path.join(DIST_DIR, 'robots.txt');
      assert(fs.existsSync(robotsPath), 'dist/robots.txt missing in GH Pages build');
      const robots = fs.readFileSync(robotsPath, 'utf8');
      assert(
        robots.includes('Disallow: /guide-star-citizen/test-da/'),
        `GH Pages robots.txt missing /guide-star-citizen/test-da/ disallow:\n${robots}`
      );
      assert(
        robots.includes('Sitemap: https://zeni-fr.github.io/guide-star-citizen/sitemap.xml'),
        `GH Pages robots.txt wrong Sitemap:\n${robots}`
      );

      const sampleLegacy = path.join(DIST_DIR, '01-debuter/00-bienvenue-installation-et-fr/index.html');
      assert(fs.existsSync(sampleLegacy), 'Sample legacy redirect HTML missing in GH Pages build');
      const legacyHtml = fs.readFileSync(sampleLegacy, 'utf8');
      assert(
        !legacyHtml.includes('/guide-star-citizen/guide-star-citizen/'),
        'Double base prefix /guide-star-citizen/guide-star-citizen/ detected in GH Pages redirect HTML'
      );
      assert(
        legacyHtml.includes('/guide-star-citizen/debuter/bienvenue-installation-et-fr/'),
        'Legacy redirect does not point to /guide-star-citizen/debuter/bienvenue-installation-et-fr/'
      );
      return 'robots.txt & redirects verified without double prefix';
    });

    await check('Standard build (cmd /c "npm run build") restores base /', () => {
      const buildRes = runCmdSync('npm run build', { GITHUB_PAGES: 'false' });
      assert(buildRes.status === 0, `Standard build failed:\n${buildRes.stderr || buildRes.stdout}`);
      assert(fs.existsSync(path.join(DIST_DIR, 'index.html')), 'dist/index.html missing after build');
      return 'exit 0, dist/ restored';
    });
  } else {
    console.log('  [SKIP] --skip-build enabled, using existing dist/');
  }

  // -------------------------------------------------------------------------
  // 2. Search-index hash uniqueness, links, redirects, test-da removal
  // -------------------------------------------------------------------------
  console.log('\n[2/6] Search Index Hash, Internal Links, Redirects & Slugs');
  const allDistHtml = walkFiles(DIST_DIR, '.html');

  await check('search-index.json ?v=<hash> identical across 100% of dist/**/*.html', () => {
    assert(allDistHtml.length > 0, 'No HTML files found in dist/');
    const tokens = new Set();
    let totalMatches = 0;
    let pagesWithHeaderToken = 0;

    for (const file of allDistHtml) {
      const html = fs.readFileSync(file, 'utf8');
      const matches = [...html.matchAll(/data-index-url="([^"]*search-index\.json\?v=([^"&]+))"/g)];
      if (matches.length > 0) pagesWithHeaderToken++;
      for (const m of matches) {
        totalMatches++;
        tokens.add(m[2]);
      }
    }
    assert(totalMatches >= 2, `Expected >= 2 data-index-url occurrences, found ${totalMatches}`);
    assert(
      tokens.size === 1,
      `Expected exactly 1 unique ?v=<hash> token across all HTML pages, found ${tokens.size}: ${[...tokens].join(', ')}`
    );
    return `1 unique token (${[...tokens][0]}) across ${pagesWithHeaderToken} pages (${totalMatches} attributes)`;
  });

  await check('src/content/docs/test-da.mdx and dist/test-da/ absent', () => {
    assert(!fs.existsSync(path.join(SRC_DIR, 'content/docs/test-da.mdx')), 'src/content/docs/test-da.mdx still exists');
    assert(!fs.existsSync(path.join(DIST_DIR, 'test-da')), 'dist/test-da/ still exists');
    return 'absent from source and dist';
  });

  await check('Zero broken internal links across all dist/**/*.html', () => {
    const broken = [];
    for (const file of allDistHtml) {
      const html = fs.readFileSync(file, 'utf8');
      const relFile = path.relative(DIST_DIR, file);
      const attrRegex = /\b(?:href|src)="(\/[^"]*)"/g;
      for (const m of html.matchAll(attrRegex)) {
        const val = m[1];
        if (val.startsWith('//')) continue;
        if (!resolveDistTarget(val)) {
          broken.push(`${relFile} -> ${val}`);
        }
      }
      const refreshMatch = html.match(/http-equiv="refresh"[^>]*content="0;url=([^"]+)"/i);
      if (refreshMatch) {
        const target = refreshMatch[1];
        if (target.startsWith('/') && !resolveDistTarget(target)) {
          broken.push(`${relFile} (refresh) -> ${target}`);
        }
      }
    }
    assert(broken.length === 0, `Found ${broken.length} broken internal link(s):\n  ${broken.slice(0, 15).join('\n  ')}`);
    return `${allDistHtml.length} HTML files scanned, 0 broken links`;
  });

  await check('sitemap.xml: 0 broken links & 0 numeric prefixes', () => {
    const smPath = path.join(DIST_DIR, 'sitemap.xml');
    assert(fs.existsSync(smPath), 'dist/sitemap.xml missing');
    const xml = fs.readFileSync(smPath, 'utf8');
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    assert(locs.length >= 45, `Expected >= 45 sitemap URLs, got ${locs.length}`);

    const broken = [];
    const prefixed = [];
    for (const loc of locs) {
      const u = new URL(loc);
      if (/\/0\d-/.test(u.pathname)) prefixed.push(u.pathname);
      if (!resolveDistTarget(u.pathname)) broken.push(u.pathname);
    }
    assert(prefixed.length === 0, `Numeric prefixes found in sitemap.xml: ${prefixed.join(', ')}`);
    assert(broken.length === 0, `Broken URLs in sitemap.xml: ${broken.join(', ')}`);
    return `${locs.length} URLs valid, 0 prefixes`;
  });

  await check('search-index.json: 0 broken links & 0 numeric prefixes', () => {
    const siPath = path.join(DIST_DIR, 'search-index.json');
    assert(fs.existsSync(siPath), 'dist/search-index.json missing');
    const data = JSON.parse(fs.readFileSync(siPath, 'utf8'));
    assert(Array.isArray(data.pages) && data.pages.length === 41, `Expected 41 pages in search-index.json, got ${data.pages?.length}`);
    assert(Array.isArray(data.glossary) && data.glossary.length >= 100, `Expected >= 100 glossary items`);

    const broken = [];
    const prefixed = [];
    const checkUrl = (u, ctx) => {
      if (!u) return;
      if (/\/0\d-/.test(u)) prefixed.push(`${ctx}: ${u}`);
      if (u.startsWith('/') && !resolveDistTarget(u)) broken.push(`${ctx}: ${u}`);
    };
    for (const p of data.pages) {
      checkUrl(p.href, `page ${p.slug}`);
      if (p.slug && /^0\d-/.test(p.slug)) prefixed.push(`page slug: ${p.slug}`);
    }
    for (const g of data.glossary) {
      checkUrl(g.href, `glossary ${g.id || g.term}`);
      checkUrl(g.dictHref, `glossary dictHref ${g.id || g.term}`);
    }
    assert(prefixed.length === 0, `Numeric prefixes in search-index.json: ${prefixed.slice(0, 10).join(', ')}`);
    assert(broken.length === 0, `Broken URLs in search-index.json: ${broken.slice(0, 10).join(', ')}`);
    return `${data.pages.length} pages + ${data.glossary.length} glossary entries valid`;
  });

  await check('All 41 legacy /0X-.../ URLs exist as valid redirects to clean slugs', () => {
    const missing = [];
    const badTarget = [];
    for (const [oldSlug, newSlug] of Object.entries(LEGACY_SLUG_MAP)) {
      const legacyFile = resolveDistTarget(`/${oldSlug}/`);
      if (!legacyFile) {
        missing.push(`/${oldSlug}/`);
        continue;
      }
      const html = fs.readFileSync(legacyFile, 'utf8');
      const expectedTarget = `/${newSlug}/`;
      if (!html.includes(expectedTarget)) {
        badTarget.push(`/${oldSlug}/ does not redirect to ${expectedTarget}`);
      }
      if (!resolveDistTarget(expectedTarget)) {
        badTarget.push(`Target ${expectedTarget} missing in dist/`);
      }
    }
    assert(missing.length === 0, `Missing legacy redirect pages (${missing.length}): ${missing.slice(0, 10).join(', ')}`);
    assert(badTarget.length === 0, `Invalid legacy redirect targets: ${badTarget.slice(0, 10).join(', ')}`);
    return '41/41 legacy redirects verified';
  });

  // -------------------------------------------------------------------------
  // 3. robots.txt, TechArticle JSON-LD, <title>, @fontsource, manifest PNGs
  // -------------------------------------------------------------------------
  console.log('\n[3/6] robots.txt, TechArticle JSON-LD, Fonts & Manifest Icons');

  await check('dist/robots.txt dynamic output (canonicalUrl + withBase("/test-da/"))', () => {
    assert(!fs.existsSync(path.join(ROOT_DIR, 'public/robots.txt')), 'Static public/robots.txt should be deleted');
    assert(fs.existsSync(path.join(SRC_DIR, 'pages/robots.txt.ts')), 'src/pages/robots.txt.ts missing');
    const robots = fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8');
    assert(robots.includes('User-agent: *'), 'Missing User-agent: *');
    assert(robots.includes('Allow: /'), 'Missing Allow: /');
    assert(robots.includes('Disallow: /test-da/'), 'Missing Disallow: /test-da/');
    assert(robots.includes('Sitemap: https://zeni-fr.github.io/sitemap.xml'), 'Missing Sitemap URL');
    return 'dynamic robots.txt verified';
  });

  await check('TechArticle JSON-LD & optimized <title> on all 41 doc pages', () => {
    for (const slug of NEW_DOC_SLUGS) {
      const file = resolveDistTarget(`/${slug}/`);
      assert(file, `Missing doc page dist/${slug}/index.html`);
      const html = fs.readFileSync(file, 'utf8');

      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      assert(titleMatch, `Missing <title> on ${slug}`);
      const title = titleMatch[1].trim();
      assert(title.endsWith('| Compagnon SC'), `Title "${title}" on ${slug} does not end with "| Compagnon SC"`);
      assert(
        title.includes('Guide') || title.includes('Alpha 5.0') || title.includes('Star Citizen'),
        `Title "${title}" on ${slug} lacks long-tail keywords`
      );
      assert(!/Star Citizen.*Star Citizen/i.test(title), `Duplicate "Star Citizen" in title "${title}" on ${slug}`);

      const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
      const schemas = ldMatches.map((m) => JSON.parse(m[1]));
      const tech = schemas.find((s) => s['@type'] === 'TechArticle');
      assert(tech, `Missing TechArticle JSON-LD on ${slug}`);
      assert(/^\d{4}-\d{2}-\d{2}/.test(String(tech.datePublished || '')), `Missing/invalid datePublished on ${slug}`);
      assert(/^\d{4}-\d{2}-\d{2}/.test(String(tech.dateModified || '')), `Missing/invalid dateModified on ${slug}`);
      assert(
        String(tech.dateModified) >= String(tech.datePublished),
        `dateModified (${tech.dateModified}) < datePublished (${tech.datePublished}) on ${slug}`
      );
      assert(tech.author && typeof tech.author.url === 'string' && tech.author.url.startsWith('http'), `Missing author.url on ${slug}`);
      assert(
        tech.publisher &&
          tech.publisher.logo &&
          (typeof tech.publisher.logo === 'string' || typeof tech.publisher.logo.url === 'string'),
        `Missing publisher.logo on ${slug}`
      );
    }
    return `41/41 doc pages have valid TechArticle JSON-LD & long-tail <title>`;
  });

  await check('MobiGlasLayout.astro imports exactly the 5 expected @fontsource files', () => {
    const layoutPath = path.join(SRC_DIR, 'layouts/MobiGlasLayout.astro');
    const src = fs.readFileSync(layoutPath, 'utf8');
    const imports = [...src.matchAll(/import\s+['"](@fontsource\/[^'"]+)['"]/g)].map((m) => m[1]);
    const expected = [
      '@fontsource/inter/latin-400.css',
      '@fontsource/inter/latin-600.css',
      '@fontsource/inter/latin-700.css',
      '@fontsource/barlow-condensed/latin-700.css',
      '@fontsource/jetbrains-mono/latin-500.css',
    ];
    assert(
      imports.length === 5,
      `Expected 5 @fontsource imports in MobiGlasLayout.astro, found ${imports.length}: ${imports.join(', ')}`
    );
    for (const exp of expected) {
      assert(imports.includes(exp), `Missing expected font import: ${exp}`);
    }
    return 'exact 5 @fontsource imports verified';
  });

  await check('dist/manifest.webmanifest & PNG icons (192x192, 512x512, 180x180) dimensions match', () => {
    const manifestPath = path.join(DIST_DIR, 'manifest.webmanifest');
    assert(fs.existsSync(manifestPath), 'dist/manifest.webmanifest missing');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert(Array.isArray(manifest.icons), 'manifest.icons missing');

    for (const sizeStr of ['192x192', '512x512', '180x180']) {
      const iconEntry = manifest.icons.find((i) => i.sizes === sizeStr && i.type === 'image/png');
      assert(iconEntry, `manifest.webmanifest missing PNG icon entry for sizes="${sizeStr}"`);
      const relSrc = iconEntry.src.replace(/^\.\//, '/');
      const iconFile = resolveDistTarget(relSrc.startsWith('/') ? relSrc : `/${relSrc}`);
      assert(iconFile, `Icon file ${iconEntry.src} missing in dist/`);
      const dims = readPngDimensions(iconFile);
      const [expW, expH] = sizeStr.split('x').map(Number);
      assert(
        dims.width === expW && dims.height === expH,
        `${iconEntry.src} has actual dimensions ${dims.width}x${dims.height}, expected ${sizeStr}`
      );
    }

    const homeHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
    assert(homeHtml.includes('rel="apple-touch-icon"') && homeHtml.includes('180x180'), 'Missing apple-touch-icon 180x180 link in index.html');
    return '192x192, 512x512, 180x180 PNG dimensions verified';
  });

  // -------------------------------------------------------------------------
  // 4. Local server routing `/` (serve-local.mjs & astro preview)
  // -------------------------------------------------------------------------
  console.log('\n[4/6] Local Server Routing Checks');

  await check('node scripts/serve-local.mjs serves HTTP 200 on / and key routes', async () => {
    const port = await getFreePort();
    const proc = spawn(process.execPath, [path.join(ROOT_DIR, 'scripts/serve-local.mjs')], {
      cwd: ROOT_DIR,
      env: { ...process.env, PORT: String(port), NO_OPEN: '1' },
      stdio: 'ignore',
    });
    try {
      const routes = [
        '/',
        '/debuter/bienvenue-installation-et-fr/',
        '/outils/dictionnaire-star-citizen/',
        '/recherche/',
        '/robots.txt',
        '/sitemap.xml',
        '/search-index.json',
      ];
      for (const r of routes) {
        const res = await waitForHttp(`http://127.0.0.1:${port}${r}`, 10000);
        assert(res.status === 200, `serve-local.mjs returned ${res.status} on ${r}`);
      }
      return `HTTP 200 on ${routes.length} routes (port ${port})`;
    } finally {
      killProcessTree(proc);
    }
  });

  await check('cmd /c "npm run preview" serves HTTP 200 on /', async () => {
    const port = await getFreePort();
    const isWin = process.platform === 'win32';
    const cmd = `npm run preview -- --force --port ${port} --host 127.0.0.1`;
    const proc = isWin
      ? spawn('cmd.exe', ['/c', cmd], { cwd: ROOT_DIR, stdio: 'ignore' })
      : spawn('sh', ['-c', cmd], { cwd: ROOT_DIR, stdio: 'ignore' });
    try {
      const res = await waitForHttp(`http://127.0.0.1:${port}/`, 15000);
      assert(res.status === 200, `astro preview returned ${res.status} on /`);
      const body = await res.text();
      assert(body.includes('COMPAGNON') && body.includes('<html'), 'astro preview / did not return valid home HTML');
      return `HTTP 200 on / (port ${port})`;
    } finally {
      killProcessTree(proc);
      runCmdSync('npx astro preview stop');
    }
  });

  // -------------------------------------------------------------------------
  // 5. Static Content & Structure Checks (R1, R3, R4, R6)
  // -------------------------------------------------------------------------
  console.log('\n[5/6] Content, Typography & Structure Checks');
  const homeHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

  await check('Home: Hero max 2 CTAs (no DICO CTA) & 4 main sections', () => {
    const mainMatch = homeHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    assert(mainMatch, 'Missing <main> in dist/index.html');
    const mainContent = mainMatch[1];

    // Count top-level sections inside main excluding hidden #home-resume-banner and nested ProfileSwitcher sections
    const sections = [...mainContent.matchAll(/<section\b([^>]*)>/gi)];
    const mainSections = sections.filter(
      (s) => !s[1].includes('id="home-resume-banner"') && !s[1].includes('data-switcher-root=')
    );
    assert(
      mainSections.length === 4,
      `Expected 4 main sections on home (Hero, ProfileSwitcher, 7 Dossiers, FAQ), found ${mainSections.length}`
    );

    // Inspect Hero section (first main section)
    const firstSectionEnd = mainContent.indexOf('</section>');
    const heroHtml = mainContent.slice(0, firstSectionEnd);
    const ctaLinks = [...heroHtml.matchAll(/<a\b[^>]*class="[^"]*hud-btn[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)];
    assert(ctaLinks.length <= 2 && ctaLinks.length >= 1, `Expected 1..2 CTA buttons in Hero, found ${ctaLinks.length}`);
    for (const cta of ctaLinks) {
      const txt = stripTags(cta[1]).trim();
      assert(!/\bDICO\b/i.test(txt), `Forbidden DICO CTA still present in Hero: "${txt}"`);
    }
    return `4 main sections, ${ctaLinks.length} Hero CTAs`;
  });

  await check('Home: Global verification date + non-GitHub contact + mentions-legales email', () => {
    assert(homeHtml.includes('Alpha 5.0 LIVE'), 'Hero missing Alpha 5.0 LIVE verification indicator');
    assert(/\d{2}\/\d{2}\/\d{4}/.test(homeHtml), 'Home missing formatted verification date (DD/MM/YYYY)');
    assert(
      homeHtml.includes('mailto:') || homeHtml.includes('/mentions-legales/#contact'),
      'Home missing non-GitHub contact/feedback link'
    );

    const mentionsPath = resolveDistTarget('/mentions-legales/');
    assert(mentionsPath, 'dist/mentions-legales/index.html missing');
    const mentionsHtml = fs.readFileSync(mentionsPath, 'utf8');
    const mailtoMatch = mentionsHtml.match(/href="mailto:([^"?]+)(?:\?[^"]*)?"/i);
    assert(mailtoMatch && mailtoMatch[1].includes('@'), 'mentions-legales missing dedicated mailto: contact email');
    return `date present, contact email ${mailtoMatch[1]}`;
  });

  await check('Home: No jargon in "debutant" tab (ProfileSwitcher)', () => {
    const debutantPanelMatch = homeHtml.match(/data-switcher-panel="debutant"[\s\S]*?(?=data-switcher-panel=|<!--\s*={3,}|<\/section>)/i);
    assert(debutantPanelMatch, 'Missing data-switcher-panel="debutant" in dist/index.html');
    const panelText = stripTags(debutantPanelMatch[0]);
    const bannedJargon = [
      'global.ini',
      'ASOP',
      'Master Modes',
      'Imprint',
      'Referral',
      'Starter Pack',
      'Vulkan',
      'SCM',
      'NAV',
      'ATC',
      'Quantum',
      'Spawn',
      'FPS',
    ];
    const found = bannedJargon.filter((term) => new RegExp(`\\b${term.replace('.', '\\.')}\\b`, 'i').test(panelText));
    assert(found.length === 0, `Jargon found in debutant tab: ${found.join(', ')}`);

    // Also inspect hint in script/JSON/data attribute for debutant
    const hintMatch = homeHtml.match(/debutant[^}]*hint['"]?\s*:\s*['"]([^'"]+)['"]/i);
    if (hintMatch) {
      const hintFound = bannedJargon.filter((term) => new RegExp(`\\b${term.replace('.', '\\.')}\\b`, 'i').test(hintMatch[1]));
      assert(hintFound.length === 0, `Jargon found in debutant hint: ${hintFound.join(', ')}`);
    }
    return '0 banned jargon terms in debutant tab';
  });

  await check('Long beginner guides (>1400 words): "Parcours express 3 min" + closed <HudAccordion>', () => {
    const longBeginnerSlugs = ['debuter/bienvenue-installation-et-fr', 'debuter/controles-et-reglages'];
    for (const slug of longBeginnerSlugs) {
      const file = resolveDistTarget(`/${slug}/`);
      assert(file, `Missing ${slug}`);
      const html = fs.readFileSync(file, 'utf8');
      assert(html.includes('Parcours express 3 min'), `${slug} missing "Parcours express 3 min" callout`);
      const proseStart = html.indexOf('<article class="hud-prose');
      const asideStart = html.indexOf('<aside aria-label="Copilote de fiche"');
      const articleHtml =
        proseStart !== -1 ? html.slice(proseStart, asideStart > proseStart ? asideStart : undefined) : html;
      const detailsTags = [...articleHtml.matchAll(/<details\b([^>]*)>/gi)];
      const accordionTags = detailsTags.filter((d) => /hud-accordion/i.test(d[1]));
      assert(accordionTags.length >= 1, `${slug} missing <details class="hud-accordion"> (<HudAccordion>)`);
      const hasClosedAccordion = accordionTags.some((d) => !/\bopen\b/i.test(d[1]));
      assert(hasClosedAccordion, `${slug} has no closed-by-default <HudAccordion>`);
    }
    return 'both long beginner guides verified';
  });

  await check('Typography: \\u00A0? on "Quel est ton profil aujourd\'hui\\u00A0?" & FlightCycleDiagram md:hidden', () => {
    assert(
      /aujourd(?:['’]|&#39;|&rsquo;)hui\u00A0\?/.test(homeHtml),
      'Missing non-breaking space \\u00A0? on "Quel est ton profil aujourd\'hui ?"'
    );

    const fcdSrc = fs.readFileSync(path.join(SRC_DIR, 'components/FlightCycleDiagram.astro'), 'utf8');
    assert(
      /class="[^"]*\bmd:hidden\b[^"]*"[^>]*>[^<]*Fais défiler horizontalement sur mobile/i.test(fcdSrc) ||
        /md:hidden[^>]*>[\s\S]{0,80}Fais défiler horizontalement sur mobile/i.test(fcdSrc),
      'FlightCycleDiagram mobile scroll hint does not have md:hidden'
    );

    const keybindSrc = fs.readFileSync(path.join(SRC_DIR, 'components/Keybind.astro'), 'utf8');
    assert(keybindSrc.includes('whitespace-nowrap') || keybindSrc.includes('white-space: nowrap'), 'Keybind missing nowrap');
    return 'non-breaking space, md:hidden & Keybind nowrap verified';
  });

  await check('Navigation numbering consistency (01..07 -> clean slugs, no 08-outils mismatch)', () => {
    const navSrc = fs.readFileSync(path.join(SRC_DIR, 'data/navigation.ts'), 'utf8');
    const guideSectionsSrc = navSrc.split('export const LEGACY_SLUG_MAP')[0];
    assert(!/0[1-8]-debuter|08-outils/.test(guideSectionsSrc), 'GUIDE_SECTIONS in navigation.ts still references old prefixed folder slugs');
    for (const code of ['01', '02', '03', '04', '05', '06', '07']) {
      assert(guideSectionsSrc.includes(`code: '${code}'`) || guideSectionsSrc.includes(`code: "${code}"`), `Missing section code ${code}`);
    }
    return 'sections 01..07 aligned cleanly';
  });

  await check('Regression: no literal u00A0 / u00a0 strings in search-index.json headings', () => {
    const siRaw = fs.readFileSync(path.join(DIST_DIR, 'search-index.json'), 'utf8');
    const siData = JSON.parse(siRaw);
    const bad = [];
    for (const p of siData.pages || []) {
      const headings = Array.isArray(p.headings) ? p.headings : [];
      for (const h of headings) {
        const txt = typeof h === 'string' ? h : JSON.stringify(h);
        if (/u00a0/i.test(txt)) bad.push(`${p.slug}: ${txt}`);
      }
      if (/u00a0/i.test(String(p.title || ''))) bad.push(`${p.slug} title: ${p.title}`);
    }
    assert(bad.length === 0, `Literal u00A0 found in search-index.json: ${bad.slice(0, 5).join('; ')}`);
    return '0 literal u00A0 escapes in search-index.json';
  });

  // -------------------------------------------------------------------------
  // 6. Real Headless Browser Verification (Desktop 1440x900, Mobile 390x844 & 360x800)
  // -------------------------------------------------------------------------
  console.log('\n[6/6] Real Headless Browser Verification (CDP)');
  const serverPort = await getFreePort();
  const serverProc = spawn(process.execPath, [path.join(ROOT_DIR, 'scripts/serve-local.mjs')], {
    cwd: ROOT_DIR,
    env: { ...process.env, PORT: String(serverPort), NO_OPEN: '1' },
    stdio: 'ignore',
  });
  let browser = null;

  try {
    await waitForHttp(`http://127.0.0.1:${serverPort}/`, 10000);
    browser = await launchHeadlessBrowser();
    const { session, bin } = browser;
    const baseUrl = `http://127.0.0.1:${serverPort}`;
    console.log(`  Using browser: ${bin}`);

    // 6.1 Desktop 1440x900 Home + Header + FlightCycleDiagram
    await check('Browser Desktop 1440x900: opaque header, no overflow, FlightCycleDiagram hint hidden', async () => {
      await session.setViewport(1440, 900, false);
      await session.navigate(`${baseUrl}/`);
      const homeStats = await session.eval(`(() => {
        const hdr = document.querySelector('header');
        const bg = hdr ? getComputedStyle(hdr).backgroundColor : '';
        const hRect = hdr ? hdr.getBoundingClientRect() : { height: 0 };
        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          headerBg: bg,
          headerHeight: hRect.height,
        };
      })()`);
      assert(!homeStats.overflow, `Desktop overflow: ${homeStats.scrollWidth} > ${homeStats.innerWidth}`);
      assert(homeStats.headerBg === 'rgb(9, 14, 23)', `Header not opaque #090E17: ${homeStats.headerBg}`);
      assert(homeStats.headerHeight <= 80, `Header too tall: ${homeStats.headerHeight}px`);

      await session.navigate(`${baseUrl}/debuter/decollage-vol-et-atterrissage/`);
      const hintHidden = await session.eval(`(() => {
        const els = Array.from(document.querySelectorAll('span, p, div')).filter(e =>
          e.textContent && e.textContent.includes('Fais défiler horizontalement sur mobile') && e.children.length === 0
        );
        return els.length > 0 && els.every(e => getComputedStyle(e).display === 'none');
      })()`);
      assert(hintHidden, 'FlightCycleDiagram mobile hint is visible on desktop 1440x900');
      return 'header rgb(9,14,23), 0 overflow, diagram mobile hint hidden';
    });

    // 6.2 HomeResumeBanner duplicate suppression
    await check('Browser: HomeResumeBanner suppresses duplicate when lastVisited === nextUnfinished', async () => {
      await session.setViewport(1440, 900, false);
      await session.navigate(`${baseUrl}/`);
      await session.eval(`(() => {
        localStorage.setItem('sc-guide-mastered-v1', JSON.stringify([]));
        localStorage.setItem('sc-guide-last-visited-v1', JSON.stringify({
          slug: 'debuter/bienvenue-installation-et-fr',
          title: 'Installation, Traduction FR & Starter Pack',
          href: '/debuter/bienvenue-installation-et-fr/'
        }));
      })()`);
      await session.navigate(`${baseUrl}/`);
      const dupCheck = await session.eval(`(() => {
        const b = document.getElementById('home-resume-banner');
        const last = document.getElementById('home-resume-last');
        const next = document.getElementById('home-resume-next');
        return { bannerHidden: b?.hidden, lastHidden: last?.hidden, nextHref: next?.getAttribute('href') };
      })()`);
      assert(dupCheck.bannerHidden === false, 'HomeResumeBanner should be visible when lastVisited exists');
      assert(dupCheck.lastHidden === true, 'home-resume-last must be hidden when matching nextUnfinished');

      await session.eval(`(() => {
        localStorage.setItem('sc-guide-last-visited-v1', JSON.stringify({
          slug: 'univers/systeme-stanton',
          title: 'Système Stanton',
          href: '/univers/systeme-stanton/'
        }));
      })()`);
      await session.navigate(`${baseUrl}/`);
      const nonDupCheck = await session.eval(`(() => ({
        lastHidden: document.getElementById('home-resume-last')?.hidden
      }))()`);
      assert(nonDupCheck.lastHidden === false, 'home-resume-last should be visible when different from nextUnfinished');

      await session.eval(`localStorage.clear()`);
      return 'duplicate suppressed, distinct lastVisited shown';
    });

    // 6.3 Mobile 390x844 & 360x800 header touch targets, drawer, no overflow
    for (const vp of [
      { w: 390, h: 844 },
      { w: 360, h: 800 },
    ]) {
      await check(`Browser Mobile ${vp.w}x${vp.h}: >=44x44px touch targets, drawer & 0 overflow`, async () => {
        await session.setViewport(vp.w, vp.h, true);
        await session.navigate(`${baseUrl}/`);
        const stats = await session.eval(`(() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth;
          const brandEl = document.querySelector('header a[aria-label*="accueil"], header a:first-of-type');
          const brandRect = brandEl ? brandEl.getBoundingClientRect() : { width: 0, height: 0 };
          const ids = ['hud-search-trigger', 'hud-profile-trigger', 'hud-mobile-menu-toggle'];
          const btns = ids.map(id => {
            const el = document.getElementById(id);
            if (!el) return { id, missing: true };
            const r = el.getBoundingClientRect();
            return { id, w: Math.round(r.width), h: Math.round(r.height), visible: r.width > 0 && r.height > 0 };
          });
          return {
            overflow,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            brandH: Math.round(brandRect.height),
            btns,
          };
        })()`);
        assert(!stats.overflow, `Mobile ${vp.w} overflow: ${stats.scrollWidth} > ${stats.innerWidth}`);
        assert(stats.brandH >= 44, `Mobile header brand link height ${stats.brandH}px < 44px`);
        for (const b of stats.btns) {
          assert(!b.missing && b.visible, `Mobile header button #${b.id} missing or invisible`);
          assert(b.w >= 44 && b.h >= 44, `Button #${b.id} too small (${b.w}x${b.h}px < 44x44px)`);
        }

        // Open mobile drawer and verify drawer links >= 44px height
        const drawerStats = await session.eval(`(async () => {
          const toggle = document.getElementById('hud-mobile-menu-toggle');
          toggle.click();
          await new Promise(r => setTimeout(r, 100));
          const drawer = document.getElementById('hud-mobile-drawer');
          const links = drawer ? Array.from(drawer.querySelectorAll('a')) : [];
          const minH = links.reduce((m, a) => Math.min(m, a.getBoundingClientRect().height), 999);
          const open = drawer ? !drawer.hidden && getComputedStyle(drawer).display !== 'none' : false;
          toggle.click();
          return { open, linkCount: links.length, minH: Math.round(minH) };
        })()`);
        assert(drawerStats.open, 'Mobile drawer did not open on toggle click');
        assert(drawerStats.linkCount >= 7, `Expected >= 7 links in mobile drawer, found ${drawerStats.linkCount}`);
        assert(drawerStats.minH >= 44, `Mobile drawer link height ${drawerStats.minH}px < 44px`);
        return `all targets >= 44x44px, drawer links minH=${drawerStats.minH}px, 0 overflow`;
      });
    }

    // 6.4 Search modal + /recherche/ truncation & mobile × close button + Quantanium regression
    await check('Browser: Search modal & /recherche/ truncation + mobile × button + Quantanium search', async () => {
      await session.setViewport(390, 844, true);
      await session.navigate(`${baseUrl}/`);
      const modalRes = await session.eval(`(async () => {
        document.getElementById('hud-search-trigger').click();
        await new Promise(r => setTimeout(r, 300));
        const modal = document.getElementById('hud-search-dialog');
        const closeBtn = modal?.querySelector('button[aria-label*="Fermer"], form[method="dialog"] button[type="submit"]');
        const closeText = closeBtn ? Array.from(closeBtn.querySelectorAll('span')).filter(s => getComputedStyle(s).display !== 'none').map(s => s.textContent.trim()).join('') : '';
        const closeRect = closeBtn ? closeBtn.getBoundingClientRect() : { width: 0, height: 0 };
        const input = document.getElementById('hud-search-input');
        input.value = 'de';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 450));
        const text = modal ? modal.innerText : '';

        // Quantanium & Quantainium search regression in #hud-search-dialog
        input.value = 'quantanium';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 350));
        const q1Text = document.getElementById('hud-search-results')?.innerText || '';

        input.value = 'quantainium';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 350));
        const q2Text = document.getElementById('hud-search-results')?.innerText || '';

        return {
          closeText,
          closeW: Math.round(closeRect.width),
          closeH: Math.round(closeRect.height),
          hasTruncation: /\\d+\\s*\\/\\s*\\d+/.test(text) && /voir tout/i.test(text),
          modalQuantanium: /Quantanium/i.test(q1Text),
          modalQuantainium: /Quantanium/i.test(q2Text),
        };
      })()`);
      assert(modalRes.closeText.includes('×'), `Expected mobile close button "×", got "${modalRes.closeText}"`);
      assert(modalRes.closeW >= 44 && modalRes.closeH >= 44, `Mobile search close button ${modalRes.closeW}x${modalRes.closeH} < 44x44`);
      assert(modalRes.hasTruncation, 'Search modal did not show truncation indicator (e.g. "12 / N — voir tout")');
      assert(modalRes.modalQuantanium, 'Search modal query "quantanium" did not return Quantanium glossary hit');
      assert(modalRes.modalQuantainium, 'Search modal query "quantainium" did not return Quantanium glossary hit');

      await session.navigate(`${baseUrl}/recherche/?q=de`);
      const pageRes = await session.eval(`(async () => {
        await new Promise(r => setTimeout(r, 400));
        const status = document.getElementById('page-search-status')?.textContent || '';
        const body = document.getElementById('sc-full-search')?.innerText || '';
        return { status, hasTruncatedCount: /\\d+\\s*\\/\\s*\\d+/.test(status) || /Afficher tous/i.test(body) };
      })()`);
      assert(pageRes.hasTruncatedCount, `/recherche/ did not display truncation status/expand button: ${pageRes.status}`);

      for (const q of ['quantanium', 'quantainium']) {
        await session.navigate(`${baseUrl}/recherche/?q=${q}`);
        const qRes = await session.eval(`(async () => {
          await new Promise(r => setTimeout(r, 400));
          return document.getElementById('page-search-results')?.innerText || '';
        })()`);
        assert(/Quantanium/i.test(qRes), `/recherche/?q=${q} did not return Quantanium glossary hit`);
      }
      return 'modal × mobile, truncation & Quantanium/Quantainium search verified on modal & /recherche/';
    });

    // 6.5 TOC rAF scroll update + no literal u00A0 in headings/TOC
    await check('Browser Desktop 1440x900: TOC active heading updates on scroll (rAF) & no literal u00A0', async () => {
      await session.setViewport(1440, 900, false);
      for (const slug of ['debuter/bienvenue-installation-et-fr', 'debuter/inventaire-et-equipement']) {
        await session.navigate(`${baseUrl}/${slug}/`);
        const badEscapes = await session.eval(`(() => {
          const items = [
            ...Array.from(document.querySelectorAll('[data-toc-link]')).map(e => e.textContent || ''),
            ...Array.from(document.querySelectorAll('article h2[id]')).map(e => e.textContent || ''),
          ];
          return items.filter(t => /u00a0/i.test(t));
        })()`);
        assert(badEscapes.length === 0, `Literal u00A0 found in headings/TOC on ${slug}: ${badEscapes.join(', ')}`);
      }

      await session.navigate(`${baseUrl}/debuter/bienvenue-installation-et-fr/`);
      const tocRes = await session.eval(`(async () => {
        const h2s = Array.from(document.querySelectorAll('article h2[id]'));
        if (h2s.length < 3) return { ok: false, reason: 'fewer than 3 h2s' };
        const target = h2s[Math.min(2, h2s.length - 1)];
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
        window.scrollBy(0, -100);
        window.dispatchEvent(new Event('scroll'));
        await new Promise(r => setTimeout(r, 150));
        const tocLinks = Array.from(document.querySelectorAll('aside a[href^="#"], nav[aria-label*="Sommaire"] a[href^="#"]'));
        const active = tocLinks.find(a => a.getAttribute('aria-current') === 'true' || a.className.includes('is-active') || a.dataset.active === 'true');
        const expected = '#' + target.id;
        return {
          ok: Boolean(active && active.getAttribute('href') === expected),
          expected,
          got: active ? active.getAttribute('href') : null,
        };
      })()`);
      assert(tocRes.ok, `TOC did not activate ${tocRes.expected} on scroll (got ${tocRes.got})`);
      return `TOC activated ${tocRes.expected} on scroll, 0 literal u00A0 escapes`;
    });

    // 6.6 Glossary mobile: collapsible <details>, pagination 30, #sc-dict-top visibility & footer non-overlap, no Dico → / 1-link TOC
    await check('Browser Mobile 390x844: Glossary <details>, pagination 30, #sc-dict-top non-overlap, no Dico/1-link TOC', async () => {
      await session.setViewport(390, 844, true);
      await session.navigate(`${baseUrl}/outils/dictionnaire-star-citizen/`);
      const dictRes = await session.eval(`(async () => {
        const details = document.getElementById('sc-dict-filters-details');
        const searchInput = document.getElementById('sc-dict-search');
        const cards = Array.from(document.querySelectorAll('#sc-dict-grid > *')).filter(c => getComputedStyle(c).display !== 'none' && !c.hidden);
        const loadMore = document.getElementById('sc-dict-load-more');
        const hasDicoSelfLink = Array.from(document.querySelectorAll('aside a')).some(a => a.textContent && a.textContent.includes('Dico →'));
        const tocLinks = document.querySelectorAll('[data-toc-link], nav[aria-label*="Sommaire"] a').length;

        let countAfterMore = cards.length;
        if (loadMore) {
          loadMore.click();
          await new Promise(r => setTimeout(r, 100));
          countAfterMore = Array.from(document.querySelectorAll('#sc-dict-grid > *')).filter(c => getComputedStyle(c).display !== 'none' && !c.hidden).length;
        }

        const floatBtn = document.getElementById('sc-dict-top');
        // Verify #sc-dict-top is visible mid-scroll
        window.scrollTo(0, 2000);
        window.dispatchEvent(new Event('scroll'));
        await new Promise(r => setTimeout(r, 150));
        const midStyle = floatBtn ? getComputedStyle(floatBtn) : null;
        const midVisible = Boolean(floatBtn && !floatBtn.hidden && midStyle.display !== 'none' && floatBtn.getBoundingClientRect().height >= 44);

        // Scroll to footer and verify #sc-dict-top hides or does not overlap footer
        const footer = document.querySelector('footer');
        footer?.scrollIntoView({ behavior: 'instant', block: 'end' });
        window.dispatchEvent(new Event('scroll'));
        await new Promise(r => setTimeout(r, 150));
        let hiddenOrNonOverlappingAtFooter = false;
        if (floatBtn && footer) {
          const style = getComputedStyle(floatBtn);
          const visible = !floatBtn.hidden && style.display !== 'none' && style.opacity !== '0' && style.visibility !== 'hidden';
          if (!visible) {
            hiddenOrNonOverlappingAtFooter = true;
          } else {
            const fb = floatBtn.getBoundingClientRect();
            const ft = footer.getBoundingClientRect();
            hiddenOrNonOverlappingAtFooter = fb.right < ft.left || fb.left > ft.right || fb.bottom < ft.top || fb.top > ft.bottom;
          }
        }

        return {
          hasFloatBtn: Boolean(floatBtn),
          midVisible,
          hiddenOrNonOverlappingAtFooter,
          detailsOpen: details ? details.open : null,
          searchVisible: searchInput ? searchInput.getBoundingClientRect().height > 0 : false,
          initialCards: cards.length,
          countAfterMore,
          hasDicoSelfLink,
          tocLinks,
        };
      })()`);
      assert(dictRes.hasFloatBtn, '#sc-dict-top floating button missing');
      assert(dictRes.midVisible, '#sc-dict-top not visible (or < 44px height) at scrollY=2000');
      assert(dictRes.hiddenOrNonOverlappingAtFooter, '#sc-dict-top remained visible and overlapped footer');
      assert(dictRes.detailsOpen === false, 'Glossary filter <details> should be collapsed on mobile');
      assert(dictRes.searchVisible, 'Glossary search input should remain visible on mobile');
      assert(dictRes.initialCards === 30, `Expected 30 initially paginated glossary terms, got ${dictRes.initialCards}`);
      assert(dictRes.countAfterMore > 30, `Load more did not reveal > 30 cards (got ${dictRes.countAfterMore})`);
      assert(!dictRes.hasDicoSelfLink, 'Dico → self-link should be hidden on dictionary page');
      assert(dictRes.tocLinks === 0, `Expected 0 TOC links on dictionary page, got ${dictRes.tocLinks}`);
      return `collapsed filters, 30->${dictRes.countAfterMore} pagination, #sc-dict-top mid-visible & footer-hidden`;
    });

    // 6.7 Distinct --hud-accent computed colors per theme
    await check('Browser: --hud-accent distinct computed colors per theme (gold, cyan, emerald, amber, red)', async () => {
      await session.setViewport(1440, 900, false);
      const routes = [
        { url: `${baseUrl}/`, expectedTheme: 'gold' },
        { url: `${baseUrl}/debuter/bienvenue-installation-et-fr/`, expectedTheme: 'cyan' },
        { url: `${baseUrl}/metiers/minage-complet/`, expectedTheme: 'emerald' },
        { url: `${baseUrl}/survie-loi/besoins-et-environnements/`, expectedTheme: 'amber' },
        { url: `${baseUrl}/combat/bases-du-dogfight/`, expectedTheme: 'red' },
      ];
      const accents = new Map();
      for (const r of routes) {
        await session.navigate(r.url);
        const info = await session.eval(`(() => ({
          theme: document.documentElement.dataset.hudTheme,
          accent: getComputedStyle(document.documentElement).getPropertyValue('--hud-accent').trim()
        }))()`);
        assert(info.theme === r.expectedTheme, `Expected theme "${r.expectedTheme}" on ${r.url}, got "${info.theme}"`);
        assert(info.accent.length > 0, `Empty --hud-accent on ${r.url}`);
        accents.set(r.expectedTheme, info.accent);
      }
      const uniqueColors = new Set(accents.values());
      assert(uniqueColors.size === 5, `Expected 5 distinct --hud-accent values, got ${uniqueColors.size}: ${JSON.stringify([...accents])}`);
      return [...accents.entries()].map(([k, v]) => `${k}=${v}`).join(', ');
    });
  } finally {
    browser?.cleanup();
    killProcessTree(serverProc);
  }

  // -------------------------------------------------------------------------
  // Summary
  // -------------------------------------------------------------------------
  const passed = results.filter((r) => r.status === 'PASS').length;
  const failed = results.filter((r) => r.status === 'FAIL').length;
  console.log(`\n=== SUMMARY: ${passed} passed, ${failed} failed (${results.length} total) ===`);
  if (failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Fatal test runner error:', err);
  process.exit(1);
});
