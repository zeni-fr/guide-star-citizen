#!/usr/bin/env node
/**
 * Serveur HTTP local léger (zéro dépendance) pour consulter le Compagnon Star Citizen
 * en local avec un impact minimal sur la RAM et le CPU pendant le jeu.
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT || 4321);
const URL = `http://${HOST}:${PORT}/`;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function openBrowser(targetUrl) {
  if (process.env.NO_OPEN === '1') return;
  if (process.platform === 'win32') {
    spawn('cmd.exe', ['/c', 'start', '', targetUrl], {
      detached: true,
      stdio: 'ignore',
    }).unref();
  } else if (process.platform === 'darwin') {
    spawn('open', [targetUrl], { detached: true, stdio: 'ignore' }).unref();
  } else {
    spawn('xdg-open', [targetUrl], { detached: true, stdio: 'ignore' }).unref();
  }
}

function ensureDistBuilt() {
  const indexFile = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(indexFile)) return;

  console.log('[MOBI_OS] Dossier dist/ absent — lancement du build Astro...');
  const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const res = spawnSync(npmBin, ['run', 'build'], {
    cwd: ROOT_DIR,
    stdio: 'inherit',
  });
  if (res.status !== 0) {
    console.error('[MOBI_OS] Échec du build Astro. Vérifiez les erreurs ci-dessus.');
    process.exit(res.status || 1);
  }
}

function resolveFilePath(reqUrl) {
  const cleanUrl = (reqUrl || '/').split('?')[0].split('#')[0];
  let decoded;
  try {
    decoded = decodeURIComponent(cleanUrl);
  } catch {
    return null;
  }

  const normalized = path.normalize(decoded).replace(/^(\.\.[/\\])+/, '');
  const candidate = path.join(DIST_DIR, normalized);

  // Protection contre la traversée de répertoire
  if (!candidate.startsWith(DIST_DIR)) return null;

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }

  const indexCandidate = path.join(candidate, 'index.html');
  if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) {
    return indexCandidate;
  }

  const htmlCandidate = `${candidate}.html`;
  if (fs.existsSync(htmlCandidate) && fs.statSync(htmlCandidate).isFile()) {
    return htmlCandidate;
  }

  return null;
}

ensureDistBuilt();

const server = http.createServer((req, res) => {
  const filePath = resolveFilePath(req.url);
  if (!filePath) {
    const notFound = path.join(DIST_DIR, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    if (fs.existsSync(notFound)) {
      fs.createReadStream(notFound).pipe(res);
    } else {
      res.end('<h1>404 — Page introuvable</h1><p><a href="/">Retour au Compagnon Star Citizen</a></p>');
    }
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
  });
  fs.createReadStream(filePath).pipe(res);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`[MOBI_OS] Le guide tourne déjà sur ${URL} — ouverture du navigateur...`);
    openBrowser(URL);
    process.exit(0);
  }
  console.error('[MOBI_OS] Erreur serveur :', err.message);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log('==============================================================');
  console.log('   COMPAGNON STAR CITIZEN // MOBI_OS v4.1 — SERVEUR LOCAL');
  console.log('==============================================================');
  console.log(`   URL      : ${URL}`);
  console.log('   Statut   : ACTIF (100 % local, faible empreinte RAM/CPU)');
  console.log('   Arrêt    : Fermez cette fenêtre ou appuyez sur Ctrl + C');
  console.log('==============================================================\n');
  openBrowser(URL);
});
