// rubiks-cube-solver-01 entry: Kociemba two-phase (cubejs 1.3.2 lineage, MIT) with a fixed search
// budget per cube, keeping the shortest solution the search finds. Deterministic: budget is counted
// in nodes, never in wall time, so two executions write the same bytes.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const NODES = 12_000_000;

initTables();
for (const id of readdirSync(I).sort()) {
  const txt = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(txt);
  let moves = [];
  if (cube !== null) {
    const r = solve(cube, { maxLength: 22, first: false, nodes: NODES });
    if (r.moves) moves = r.moves;
    else {
      const f = solve(cube, { maxLength: 24, first: true, nodes: NODES });
      if (f.moves) moves = f.moves;
    }
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
