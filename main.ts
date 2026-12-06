// main.ts — the hand-in program for Mercusuar Senja (Node 22, stdlib only).
//
// It copies this repository's game/ and screenshots/ into the output
// directory and writes output/dossier.json with buildDossier from the
// vendored make.fun library. Outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The run is deterministic: the same input files always produce the same
// output bytes, because the copy is a plain recursive copy and the dossier
// is a pure function of the copied files.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail fast, before copying anything, when the entry is missing its page:
// a clearer error than a dossier refusal three steps later.
const indexHtml = join(here, 'game', 'index.html');
if (!existsSync(indexHtml) || !statSync(indexHtml).isFile()) {
  console.error('main.ts: game/index.html is missing (the page a browser opens, at game/\'s root)');
  process.exit(1);
}
const shots = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter((n) => !n.startsWith('.'))
  : [];
if (shots.length < 3 || shots.length > 4) {
  console.error(`main.ts: screenshots/ holds ${shots.length} images, need 3 or 4`);
  process.exit(1);
}

// Caps matching the scorer's own limits: at most 4 screenshots of 256 KiB,
// at most 993 files and 48 MiB under game/, paths under 1000 bytes, and a
// dossier text budget of 160 KiB. buildDossier refuses anything over them.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  // A short receipt on stdout: what went in and how big the dossier is, so
  // a local run can be eyeballed before the entry is handed to the grader.
  const gameFiles = readdirSync(join(out, 'game'), { recursive: true }).length;
  console.log(
    `main.ts: wrote ${out}/dossier.json (${dossier.length} bytes) ` +
      `from game/ (${gameFiles} entries) and screenshots/ (${shots.length} images)`,
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
