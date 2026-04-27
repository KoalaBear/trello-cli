import type { OutputFormat } from './output.js';

/**
 * Process-wide flag state set by global commander options. Commands read
 * from this rather than threading flags through every signature.
 */
export interface GlobalState {
  format: OutputFormat;
  fields?: string[];
  pretty: boolean;
  debug: boolean;
}

const state: GlobalState = {
  format: 'table',
  pretty: true,
  debug: false,
};

export function getGlobals(): GlobalState {
  return state;
}

export function setGlobals(updates: Partial<GlobalState>): void {
  Object.assign(state, updates);
}

/**
 * Apply commander's parsed global options into our state.
 */
export function applyGlobalOptions(opts: {
  json?: boolean;
  csv?: boolean;
  raw?: boolean;
  fields?: string;
  debug?: boolean;
  pretty?: boolean;
}): void {
  if (opts.json) state.format = 'json';
  else if (opts.csv) state.format = 'csv';
  else if (opts.raw) state.format = 'raw';
  if (opts.fields) {
    state.fields = opts.fields
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean);
  }
  // commander's `--no-pretty` arrives as `pretty: false` (default true).
  if (opts.pretty === false) state.pretty = false;
  if (opts.debug) state.debug = true;
}
