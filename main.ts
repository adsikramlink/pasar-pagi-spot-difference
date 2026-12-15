// PASAR PAGI — spot the difference, handed in for the make.fun bounty
// "Make the best spot the difference game"
// (best-spot-the-difference-game-20261215-0400).
//
// The playable game is game/index.html: one self-contained canvas page,
// no network requests, no libraries, no external assets. Six Indonesian
// scenes (morning market, coffee stall, dusk harbour, rice fields, train
// station, lantern festival), each with two near-identical pictures and
// 8 differences to hunt. This program stages game/ and screenshots/ into
// the output directory and asks the vendored make.fun library to write
// the dossier the judge reads.
//
//   node main.ts                          writes to /output (the grader)
//   MAKEFUN_OUTPUT_DIR=out node main.ts   writes to ./out (a local dry run)
//
// Node 22 standard library only; nothing to install.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.')).sort();
console.log(`PASAR PAGI staged in ${out}`);
console.log(`  game/index.html  ${statSync(join(out, 'game', 'index.html')).size} bytes, self-contained, offline`);
console.log(`  screenshots      ${shots.join(', ')}`);
console.log(`  dossier.json     ${Buffer.byteLength(dossier)} bytes`);
