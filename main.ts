// rubiks-cube-solver-01 entry: Kociemba two-phase (cubejs 1.3.2 lineage, MIT) with a fixed,
// node-counted search budget per cube, keeping the shortest solution the search finds. The budget
// is counted in nodes, never in wall time, so two executions write the same bytes; the cap starts
// at 20 moves because the drawn cubes are 16-18 move scrambles and every extra move costs score.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const NODES = 20_000_000;

initTables();
for (const id of readdirSync(I).sort()) {
  const txt = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(txt);
  let moves = [];
  if (cube !== null) {
    let r = solve(cube, { maxLength: 20, first: false, nodes: NODES });
    if (!r.moves) r = solve(cube, { maxLength: 22, first: false, nodes: NODES });
    if (!r.moves) r = solve(cube, { maxLength: 24, first: true, nodes: NODES });
    if (r.moves) moves = r.moves;
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
