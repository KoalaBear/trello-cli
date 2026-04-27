import Table from 'cli-table3';
import pc from 'picocolors';
import { isatty } from 'node:tty';
import { stdout, stderr } from 'node:process';

export type OutputFormat = 'table' | 'json' | 'csv' | 'raw';

export interface RenderOptions {
  format: OutputFormat;
  /** Comma-separated column list for table/csv. */
  fields?: string[];
  /** Pretty-print JSON. */
  pretty?: boolean;
}

/**
 * Decide if the current stdout supports color. Honors NO_COLOR
 * (https://no-color.org) and FORCE_COLOR.
 */
export function supportsColor(): boolean {
  if (process.env.NO_COLOR) return false;
  if (process.env.FORCE_COLOR && process.env.FORCE_COLOR !== '0') return true;
  return isatty(stdout.fd);
}

export function colorize(text: string, color: keyof typeof pc): string {
  if (!supportsColor()) return text;
  const fn = pc[color];
  return typeof fn === 'function' ? (fn as (s: string) => string)(text) : text;
}

/**
 * Render any value to stdout. Routes to format-specific renderers.
 */
export function render(value: unknown, options: RenderOptions): void {
  switch (options.format) {
    case 'json':
      stdout.write(JSON.stringify(value, null, options.pretty === false ? 0 : 2) + '\n');
      return;
    case 'raw':
      if (typeof value === 'string') {
        stdout.write(value + (value.endsWith('\n') ? '' : '\n'));
      } else {
        stdout.write(JSON.stringify(value) + '\n');
      }
      return;
    case 'csv':
      stdout.write(renderCsv(value, options.fields) + '\n');
      return;
    case 'table':
      stdout.write(renderTable(value, options.fields) + '\n');
      return;
  }
}

/**
 * Render an object or array as a table. If `fields` is omitted, columns
 * are inferred from the first item's keys.
 */
export function renderTable(value: unknown, fields?: string[]): string {
  const rows = toRows(value);
  if (rows.length === 0) return colorize('(no results)', 'gray');
  const cols = fields && fields.length > 0 ? fields : inferColumns(rows);
  const table = new Table({
    head: cols.map((c) => colorize(c, 'bold')),
    style: { head: [], border: supportsColor() ? ['gray'] : [] },
    wordWrap: false,
  });
  for (const row of rows) {
    table.push(cols.map((c) => formatCell(getField(row, c))));
  }
  return table.toString();
}

/**
 * Render to CSV per RFC 4180.
 */
export function renderCsv(value: unknown, fields?: string[]): string {
  const rows = toRows(value);
  if (rows.length === 0) return '';
  const cols = fields && fields.length > 0 ? fields : inferColumns(rows);
  const lines: string[] = [];
  lines.push(cols.map(csvEscape).join(','));
  for (const row of rows) {
    lines.push(cols.map((c) => csvEscape(stringifyCell(getField(row, c)))).join(','));
  }
  return lines.join('\n');
}

function toRows(value: unknown): Array<Record<string, unknown>> {
  if (value === null || value === undefined) return [];
  if (Array.isArray(value)) {
    return value.map((v) =>
      typeof v === 'object' && v !== null ? (v as Record<string, unknown>) : { value: v },
    );
  }
  if (typeof value === 'object') return [value as Record<string, unknown>];
  return [{ value }];
}

/**
 * Pull the most useful columns from the first row. Prefer common Trello
 * identifiers (id, name) up front, then everything else.
 */
function inferColumns(rows: Array<Record<string, unknown>>): string[] {
  const keys = new Set<string>();
  for (const row of rows) {
    for (const k of Object.keys(row)) {
      if (typeof row[k] === 'object' && row[k] !== null && !Array.isArray(row[k])) continue;
      keys.add(k);
    }
  }
  const PREFERRED = ['id', 'shortLink', 'name', 'desc', 'closed', 'idBoard', 'idList', 'url'];
  const ordered: string[] = [];
  for (const p of PREFERRED) if (keys.has(p)) ordered.push(p);
  for (const k of keys) if (!ordered.includes(k)) ordered.push(k);
  // Cap at 8 columns by default to keep tables readable.
  return ordered.slice(0, 8);
}

function getField(row: Record<string, unknown>, path: string): unknown {
  if (path in row) return row[path];
  if (!path.includes('.')) return undefined;
  let cur: unknown = row;
  for (const seg of path.split('.')) {
    if (cur && typeof cur === 'object' && seg in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[seg];
    } else {
      return undefined;
    }
  }
  return cur;
}

function formatCell(v: unknown): string {
  if (v === undefined || v === null) return colorize('—', 'gray');
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (typeof v === 'number') return String(v);
  if (typeof v === 'string') return v.length > 80 ? v.slice(0, 77) + '...' : v;
  if (Array.isArray(v)) return `[${v.length}]`;
  return JSON.stringify(v);
}

function stringifyCell(v: unknown): string {
  if (v === undefined || v === null) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  return JSON.stringify(v);
}

function csvEscape(s: string): string {
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

/** Print an info/success/error line to stderr (so it doesn't pollute --json). */
export function info(message: string): void {
  stderr.write(colorize(message, 'cyan') + '\n');
}
export function success(message: string): void {
  stderr.write(colorize(message, 'green') + '\n');
}
export function warn(message: string): void {
  stderr.write(colorize(`! ${message}`, 'yellow') + '\n');
}
export function error(message: string): void {
  stderr.write(colorize(`✗ ${message}`, 'red') + '\n');
}
