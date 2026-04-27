import { Command } from 'commander';
import { deleteConfig, getConfigPath } from '../config.js';
import { info, success } from '../output.js';

export function registerLogoutCommand(program: Command): void {
  program
    .command('logout')
    .description('Delete saved Trello credentials from disk.')
    .action(() => {
      const path = getConfigPath();
      const removed = deleteConfig();
      if (removed) {
        success(`Removed credentials at ${path}.`);
      } else {
        info(`No credentials found at ${path}.`);
      }
    });
}
