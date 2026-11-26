// Japan in Numbers — hand-in program (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file: plain HTML,
// CSS and ES modules that a browser opens at app/index.html and that load
// nothing over the network. This program packages the entry: it copies
// app/ and screenshots/ into the output directory and writes dossier.json
// there with the kit's vendored buildDossier, byte for byte as the scorer
// rebuilds it. Run it locally with:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// (Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.)
// The run is deterministic: copying the same tree and rebuilding the same
// dossier yields identical bytes on every run.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy the site and its screenshots exactly as they stand in the repo.
mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The dossier caps are the gate's own: at most 4 screenshots of 256 KiB,
// at most 993 entries and 16 MiB under app/, and 160 KiB of source text.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
