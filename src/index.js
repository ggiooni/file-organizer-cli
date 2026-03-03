#!/usr/bin/env node

import { Command } from 'commander';
import { organizeFiles, undoLastOperation } from './organizer.js';

const program = new Command();

program
  .name('organize')
  .description('Organize files in a directory by type, date, or size')
  .version('1.0.0')
  .argument('<directory>', 'Directory to organize')
  .option('--by <strategy>', 'Organization strategy: type, date, or size', 'type')
  .option('--dry-run', 'Preview changes without moving files')
  .option('--undo', 'Undo the last organization operation')
  .action(async (directory, options) => {
    try {
      if (options.undo) {
        await undoLastOperation(directory);
      } else {
        await organizeFiles(directory, options.by, options.dryRun);
      }
    } catch (error) {
      console.error(`Error: ${error.message}`);
      process.exit(1);
    }
  });

program.parse();
