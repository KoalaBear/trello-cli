import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';
import type { QueryParams } from '../../sdk/http.js';

const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'] as const;
type HttpMethod = (typeof HTTP_METHODS)[number];

/**
 * Generic Trello REST escape hatch.
 *
 *   trello api GET   /members/me
 *   trello api GET   /boards/{id}/cards -q id=abc -q fields=name,url
 *   trello api POST  /cards -d '{"name":"Hi","idList":"..."}'
 *   trello api POST  /cards -q name=Hi -q idList=...
 */
export function registerApiCommand(program: Command): void {
  const cmd = program
    .command('api <method> <path>')
    .description('Call any Trello REST endpoint directly. Auth is applied automatically.');
  cmd.addHelpText(
    'after',
    `
Examples:
  $ trello api GET   /members/me --json
  $ trello api GET   /boards/{id}/cards -q fields=name,url --json
  $ trello api POST  /cards -q name="Hi" -q idList=<list-id>
  $ trello api POST  /cards -d '{"name":"Hi","idList":"..."}'
  $ trello api POST  /cards --input-json ./body.json
  $ trello api PUT   /cards/<id> -q closed=true
  $ trello api DELETE /cards/<id>

Notes:
  • Path is relative — leading "/1" is added automatically.
  • -q is repeatable; same-key repeats are joined with comma.
  • -d auto-detects JSON; non-JSON is sent verbatim.
  • For agents: prefer this over curl; auth + retries + redaction are handled.
`.trim(),
  );
  cmd
    .option('-q, --query <kv...>', 'Query parameter as key=value (repeatable)')
    .option('-d, --data <body>', 'Raw request body. JSON if it parses as JSON, else passed through.')
    .option('-H, --header <kv...>', 'Extra header as Key:Value (repeatable)')
    .option('--input-json <file>', 'Read body JSON from a file')
    .action(
      async (
        methodArg: string,
        pathArg: string,
        opts: { query?: string[]; data?: string; header?: string[]; inputJson?: string },
      ) => {
        const method = methodArg.toUpperCase() as HttpMethod;
        if (!HTTP_METHODS.includes(method)) {
          throw new Error(`Unsupported method '${methodArg}'. Use one of: ${HTTP_METHODS.join(', ')}`);
        }
        const path = pathArg.startsWith('/') ? pathArg : '/' + pathArg;

        const query: QueryParams = {};
        for (const kv of opts.query ?? []) {
          const eq = kv.indexOf('=');
          if (eq < 0) throw new Error(`Bad --query argument '${kv}', expected key=value`);
          const k = kv.slice(0, eq);
          const v = kv.slice(eq + 1);
          // Support repeat keys → comma-join.
          const existing = query[k];
          if (existing === undefined) query[k] = v;
          else if (Array.isArray(existing)) (existing as string[]).push(v);
          else query[k] = [String(existing), v];
        }

        const headers: Record<string, string> = {};
        for (const h of opts.header ?? []) {
          const c = h.indexOf(':');
          if (c < 0) throw new Error(`Bad --header argument '${h}', expected Key:Value`);
          headers[h.slice(0, c).trim()] = h.slice(c + 1).trim();
        }

        let body: unknown;
        if (opts.inputJson) {
          const { readFileSync } = await import('node:fs');
          const text = readFileSync(opts.inputJson, 'utf8');
          body = JSON.parse(text);
        } else if (opts.data !== undefined) {
          // Try JSON, fall through to string.
          try {
            body = JSON.parse(opts.data);
          } catch {
            body = opts.data;
          }
        }

        const client = getClient();
        const result = await client.request({
          method,
          path,
          query: Object.keys(query).length ? query : undefined,
          body,
          headers: Object.keys(headers).length ? headers : undefined,
        });
        const g = getGlobals();
        // For api, default to JSON since it's a power-user command.
        const fmt = g.format === 'table' ? 'json' : g.format;
        render(result, { format: fmt, fields: g.fields, pretty: g.pretty });
      },
    );
}
