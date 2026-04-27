#!/usr/bin/env tsx
/**
 * Generates SDK resource modules from spec/trello-openapi.json.
 *
 * Output: src/sdk/generated/{resource}.ts (one file per first-path-segment
 * grouping) + src/sdk/generated/index.ts.
 *
 * Each generated module exports a `<Resource>Resource` class with one
 * method per OpenAPI operation. Method signatures are derived from the
 * operationId, path parameters, query parameters, and request body schema.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SPEC_PATH = join(ROOT, 'spec/trello-openapi.json');
const OUT_DIR = join(ROOT, 'src/sdk/generated');

type HttpMethod = 'get' | 'post' | 'put' | 'delete' | 'patch';
const HTTP_METHODS: HttpMethod[] = ['get', 'post', 'put', 'delete', 'patch'];

interface OpenApiParameter {
  name: string;
  in: 'path' | 'query' | 'header' | 'cookie';
  required?: boolean;
  description?: string;
  schema?: { type?: string; default?: unknown; enum?: unknown[] };
}

interface OpenApiOperation {
  summary?: string;
  description?: string;
  operationId?: string;
  parameters?: OpenApiParameter[];
  requestBody?: {
    content?: Record<string, { schema?: { type?: string; properties?: Record<string, unknown> } }>;
    required?: boolean;
  };
}

interface OpenApiPathItem {
  parameters?: OpenApiParameter[];
  get?: OpenApiOperation;
  post?: OpenApiOperation;
  put?: OpenApiOperation;
  delete?: OpenApiOperation;
  patch?: OpenApiOperation;
}

interface OpenApiSpec {
  openapi: string;
  paths: Record<string, OpenApiPathItem>;
}

interface ProcessedOp {
  method: HttpMethod;
  path: string;
  operationId: string;
  summary: string;
  description: string;
  pathParams: OpenApiParameter[];
  queryParams: OpenApiParameter[];
  hasBody: boolean;
  bodyKind: 'json' | 'form' | 'multipart' | 'none';
  group: string;
  jsName: string;
}

/**
 * Split into tokens. We preserve any internal camelCase the input already
 * has (e.g. `customFields` stays as one token; we don't blow away the F).
 */
function tokenize(input: string): string[] {
  return input.split(/[-_\s/]+/).filter(Boolean);
}

function lowerFirst(s: string): string {
  return s ? s[0].toLowerCase() + s.slice(1) : s;
}

function upperFirst(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

function camelCase(input: string): string {
  const tokens = tokenize(input);
  if (tokens.length === 0) return '';
  return tokens.map((t, i) => (i === 0 ? lowerFirst(t) : upperFirst(t))).join('');
}

function pascalCase(input: string): string {
  return tokenize(input).map(upperFirst).join('');
}

function safeIdentifier(name: string): string {
  // Drop characters that aren't valid in JS identifiers.
  let id = name.replace(/[^a-zA-Z0-9_$]/g, '_');
  if (/^[0-9]/.test(id)) id = `_${id}`;
  // Reserved-ish names we sometimes see in query params.
  const reserved = new Set(['default', 'delete', 'class', 'enum', 'function', 'import', 'in', 'new']);
  if (reserved.has(id)) id = `${id}_`;
  return id;
}

function tsTypeForSchema(schema: OpenApiParameter['schema']): string {
  if (!schema) return 'unknown';
  switch (schema.type) {
    case 'string':
      return 'string';
    case 'integer':
    case 'number':
      return 'number';
    case 'boolean':
      return 'boolean';
    case 'array':
      return 'unknown[]';
    case 'object':
      return 'Record<string, unknown>';
    default:
      return 'unknown';
  }
}

function deriveGroup(path: string): string {
  const trimmed = path.replace(/^\/+/, '');
  const first = trimmed.split('/')[0] || 'misc';
  return first;
}

function deriveMethodName(operationId: string, fallback: { method: HttpMethod; path: string }): string {
  // Strip any chars that aren't safe in identifiers; keep only [A-Za-z0-9_-].
  const sanitize = (s: string): string => s.replace(/[^A-Za-z0-9_-]+/g, '-');
  if (operationId) {
    const candidate = camelCase(sanitize(operationId));
    if (candidate && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(candidate)) return candidate;
  }
  const path = fallback.path.replace(/[/{}]/g, '-').replace(/^-+|-+$/g, '');
  return camelCase(`${fallback.method}-${sanitize(path)}`);
}

function loadSpec(): OpenApiSpec {
  const raw = readFileSync(SPEC_PATH, 'utf8');
  return JSON.parse(raw) as OpenApiSpec;
}

function processOps(spec: OpenApiSpec): ProcessedOp[] {
  const ops: ProcessedOp[] = [];
  for (const [path, item] of Object.entries(spec.paths)) {
    const sharedParams: OpenApiParameter[] = item.parameters ?? [];
    for (const m of HTTP_METHODS) {
      const op = item[m];
      if (!op) continue;
      const params = mergeParams(sharedParams, op.parameters ?? []);
      const pathParams = params.filter((p) => p.in === 'path');
      const queryParams = params.filter((p) => p.in === 'query');
      const bodyKind = bodyKindFor(op);
      const group = deriveGroup(path);
      const operationId = op.operationId ?? '';
      const jsName = deriveMethodName(operationId, { method: m, path });
      ops.push({
        method: m,
        path,
        operationId,
        summary: op.summary ?? '',
        description: op.description ?? '',
        pathParams,
        queryParams,
        hasBody: bodyKind !== 'none',
        bodyKind,
        group,
        jsName,
      });
    }
  }
  // Disambiguate name collisions within the same group.
  const seen = new Map<string, number>();
  for (const op of ops) {
    const key = `${op.group}.${op.jsName}`;
    const n = seen.get(key) ?? 0;
    if (n > 0) {
      op.jsName = `${op.jsName}${n + 1}`;
    }
    seen.set(key, n + 1);
  }
  return ops;
}

function mergeParams(a: OpenApiParameter[], b: OpenApiParameter[]): OpenApiParameter[] {
  const byKey = new Map<string, OpenApiParameter>();
  for (const p of a) byKey.set(`${p.in}:${p.name}`, p);
  for (const p of b) byKey.set(`${p.in}:${p.name}`, p);
  return Array.from(byKey.values());
}

function bodyKindFor(op: OpenApiOperation): 'json' | 'form' | 'multipart' | 'none' {
  const content = op.requestBody?.content;
  if (!content) return 'none';
  if (content['application/json']) return 'json';
  if (content['multipart/form-data']) return 'multipart';
  if (content['application/x-www-form-urlencoded']) return 'form';
  if (content['*/*']) return 'json';
  return 'none';
}

// (Reserved for a future iteration that emits typed query shapes; currently
// the generator emits Record<string, unknown> because the Atlassian spec
// has known incompleteness — declared params are documented in JSDoc.)
function _renderQueryShape(queryParams: OpenApiParameter[]): string {
  if (queryParams.length === 0) return '';
  const lines = queryParams.map((p) => {
    const tsName = safeIdentifier(p.name);
    const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(p.name) ? p.name : JSON.stringify(p.name);
    const tsType = tsTypeForSchema(p.schema);
    const optional = p.required ? '' : '?';
    const desc = p.description?.trim() ? ` /** ${escapeComment(p.description)} */` : '';
    void tsName;
    return `    ${safeKey}${optional}: ${tsType};${desc}`;
  });
  return `{\n${lines.join('\n')}\n  }`;
}

function escapeComment(s: string): string {
  // Break up any literal `*/` so JSDoc blocks aren't accidentally closed.
  return s.replace(/\*\//g, '* /').replace(/\n+/g, ' ').slice(0, 200);
}

function renderMethod(op: ProcessedOp): string {
  const args: string[] = [];
  const pathArgs: string[] = [];
  for (const p of op.pathParams) {
    const id = safeIdentifier(p.name);
    args.push(`${id}: string | number`);
    pathArgs.push(`${JSON.stringify(p.name)}: ${id}`);
  }
  // Trello's OpenAPI spec is incomplete (many endpoints accept extra
  // query params not declared in the spec). We keep the type loose at
  // runtime — Record<string, unknown> — but render the declared param
  // names + descriptions in a JSDoc block for IDE help.
  args.push('query?: Record<string, unknown>');
  args.push('body?: unknown');

  const docLines: string[] = [];
  if (op.summary) docLines.push(op.summary);
  if (op.description && op.description !== op.summary) docLines.push(op.description);
  docLines.push(`${op.method.toUpperCase()} ${op.path}`);
  if (op.queryParams.length) {
    docLines.push('Known query params:');
    for (const p of op.queryParams) {
      const desc = p.description?.trim() ? ` — ${escapeComment(p.description)}` : '';
      docLines.push(`  - \`${p.name}\`${p.required ? ' (required)' : ''}${desc}`);
    }
  }
  const doc = `  /**\n${docLines.map((l) => `   * ${escapeComment(l)}`).join('\n')}\n   */\n`;

  const methodUpper = op.method.toUpperCase();
  const pathLiteral = JSON.stringify(op.path);
  const pathExpr =
    op.pathParams.length === 0
      ? pathLiteral
      : `HttpClient.substitutePath(${pathLiteral}, { ${pathArgs.join(', ')} })`;

  return (
    doc +
    `  ${op.jsName}(${args.join(', ')}): Promise<unknown> {\n` +
    `    return this.http.request({\n` +
    `      method: ${JSON.stringify(methodUpper)},\n` +
    `      path: ${pathExpr},\n` +
    `      query: query as any,\n` +
    `      body,\n` +
    `    });\n` +
    `  }\n`
  );
}

function renderResourceModule(group: string, ops: ProcessedOp[]): string {
  const className = `${pascalCase(group)}Resource`;
  const methods = ops.map(renderMethod).join('\n');
  return (
    `// AUTO-GENERATED. Do not edit by hand. Run \`npm run generate\` to refresh.\n` +
    `// Source: spec/trello-openapi.json\n` +
    `import { HttpClient } from '../http.js';\n` +
    `\n` +
    `export class ${className} {\n` +
    `  constructor(private http: HttpClient) {}\n` +
    `\n` +
    methods +
    `}\n`
  );
}

function renderClientModule(groups: string[]): string {
  const imports = groups
    .map((g) => `import { ${pascalCase(g)}Resource } from './${g}.js';`)
    .join('\n');
  const fields = groups.map((g) => `  readonly ${camelCase(g)}: ${pascalCase(g)}Resource;`).join('\n');
  const inits = groups.map((g) => `    this.${camelCase(g)} = new ${pascalCase(g)}Resource(http);`).join('\n');
  return (
    `// AUTO-GENERATED. Do not edit by hand. Run \`npm run generate\` to refresh.\n` +
    `import type { HttpClient } from '../http.js';\n` +
    imports +
    `\n\n` +
    `/**\n * Composed resource client. ` +
    `Each field exposes the methods for one Trello resource family.\n */\n` +
    `export class TrelloResources {\n` +
    fields +
    `\n\n  constructor(http: HttpClient) {\n` +
    inits +
    `\n  }\n}\n`
  );
}

function renderIndex(groups: string[]): string {
  const exports = groups.map((g) => `export { ${pascalCase(g)}Resource } from './${g}.js';`).join('\n');
  return (
    `// AUTO-GENERATED. Do not edit by hand.\n` +
    `export { TrelloResources } from './_client.js';\n` +
    exports +
    `\n`
  );
}

function clearOutDir(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  for (const f of readdirSync(OUT_DIR)) {
    if (f.endsWith('.ts')) {
      try {
        unlinkSync(join(OUT_DIR, f));
      } catch {}
    }
  }
}

function main(): void {
  const spec = loadSpec();
  const ops = processOps(spec);

  // Group by first path segment.
  const byGroup = new Map<string, ProcessedOp[]>();
  for (const op of ops) {
    const arr = byGroup.get(op.group) ?? [];
    arr.push(op);
    byGroup.set(op.group, arr);
  }

  clearOutDir();

  const groups = Array.from(byGroup.keys()).sort();
  for (const group of groups) {
    const arr = byGroup.get(group)!;
    arr.sort((a, b) => a.jsName.localeCompare(b.jsName));
    writeFileSync(join(OUT_DIR, `${group}.ts`), renderResourceModule(group, arr));
  }
  writeFileSync(join(OUT_DIR, '_client.ts'), renderClientModule(groups));
  writeFileSync(join(OUT_DIR, 'index.ts'), renderIndex(groups));

  const opTotal = Array.from(byGroup.values()).reduce((n, arr) => n + arr.length, 0);
  process.stdout.write(
    `Generated ${groups.length} resource modules covering ${opTotal} operations.\n`,
  );
  for (const g of groups) {
    process.stdout.write(`  ${g.padEnd(20)} ${byGroup.get(g)!.length} methods\n`);
  }
}

main();
