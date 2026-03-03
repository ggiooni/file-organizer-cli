import { readdir, rename, mkdir, readFile, writeFile, unlink } from 'fs/promises';
import { existsSync } from 'fs';
import { join, resolve } from 'path';
import chalk from 'chalk';
import { getStrategy } from './strategies/byType.js';
import { byDate } from './strategies/byDate.js';
import { bySize } from './strategies/bySize.js';

const MANIFEST_FILE = '.organize-manifest.json';

const strategies = {
  type: getStrategy,
  date: byDate,
  size: bySize,
};

export async function organizeFiles(directory, strategyName, dryRun) {
  const dir = resolve(directory);

  if (!existsSync(dir)) {
    throw new Error(`Directory "${dir}" does not exist`);
  }

  const strategy = strategies[strategyName];
  if (!strategy) {
    throw new Error(`Unknown strategy "${strategyName}". Use: type, date, or size`);
  }

  const entries = await readdir(dir, { withFileTypes: true });
  const files = entries.filter((e) => e.isFile() && e.name !== MANIFEST_FILE);

  if (files.length === 0) {
    console.log(chalk.yellow('No files to organize.'));
    return [];
  }

  const moves = [];

  for (const file of files) {
    const sourcePath = join(dir, file.name);
    const folder = await strategy(sourcePath, file.name);
    const destDir = join(dir, folder);
    const destPath = join(destDir, file.name);

    moves.push({ from: sourcePath, to: destPath, dir: destDir, folder });
  }

  if (dryRun) {
    console.log(chalk.cyan('\n  Dry Run - No files will be moved:\n'));
    for (const move of moves) {
      console.log(`  ${move.from}`);
      console.log(chalk.dim(`    -> ${move.folder}/${move.from.split(/[/\\]/).pop()}`));
    }
    console.log(chalk.cyan(`\n  Total: ${moves.length} file(s) would be moved.\n`));
    return moves;
  }

  const manifest = [];

  for (const move of moves) {
    if (!existsSync(move.dir)) {
      await mkdir(move.dir, { recursive: true });
    }
    await rename(move.from, move.to);
    manifest.push({ from: move.from, to: move.to });
    console.log(chalk.green(`  Moved: ${move.from.split(/[/\\]/).pop()} -> ${move.folder}/`));
  }

  await writeFile(join(dir, MANIFEST_FILE), JSON.stringify(manifest, null, 2));
  console.log(chalk.green(`\n  Organized ${moves.length} file(s) by ${strategyName}.\n`));

  return moves;
}

export async function undoLastOperation(directory) {
  const dir = resolve(directory);
  const manifestPath = join(dir, MANIFEST_FILE);

  if (!existsSync(manifestPath)) {
    throw new Error('No manifest found. Nothing to undo.');
  }

  const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));

  for (const entry of manifest) {
    if (existsSync(entry.to)) {
      await rename(entry.to, entry.from);
      console.log(chalk.yellow(`  Restored: ${entry.from.split(/[/\\]/).pop()}`));
    }
  }

  await unlink(manifestPath);
  console.log(chalk.green(`\n  Undo complete. Restored ${manifest.length} file(s).\n`));
}
