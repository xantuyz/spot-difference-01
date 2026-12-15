// Almost Twins hand-in program: copies game/ and screenshots/ from this
// repository to the output directory (MAKEFUN_OUTPUT_DIR, or /output in the
// grader) and writes dossier.json with the kit's buildDossier. The copy runs
// in sorted path order and embeds no timestamps, so two runs over the same
// repository produce byte-identical output.

import { copyFileSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repositoryRoot = dirname(fileURLToPath(import.meta.url));
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function listFilesSorted(directory: string): string[] {
  const found: string[] = [];
  const walk = (current: string): void => {
    const entries = readdirSync(current).sort();
    for (const entry of entries) {
      const fullPath = join(current, entry);
      if (statSync(fullPath).isDirectory()) walk(fullPath);
      else found.push(fullPath);
    }
  };
  walk(directory);
  return found.sort();
}

function copyTreeIntoOutput(treeName: string): void {
  const sourceTree = join(repositoryRoot, treeName);
  for (const sourceFile of listFilesSorted(sourceTree)) {
    const destinationFile = join(outputRoot, treeName, relative(sourceTree, sourceFile));
    mkdirSync(dirname(destinationFile), { recursive: true });
    copyFileSync(sourceFile, destinationFile);
  }
}

mkdirSync(outputRoot, { recursive: true });
copyTreeIntoOutput('game');
copyTreeIntoOutput('screenshots');

const dossierBytes = buildDossier(outputRoot, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outputRoot, 'dossier.json'), dossierBytes);
