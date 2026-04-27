import { describe, it, expect } from 'vitest';
import { renderTable, renderCsv } from '../../src/cli/output.js';

const rows = [
  { id: 'a1', name: 'First', closed: false, idBoard: 'b1' },
  { id: 'a2', name: 'Second, with comma', closed: true, idBoard: 'b1' },
];

describe('renderCsv', () => {
  it('renders RFC-4180 CSV with header inferred from first row', () => {
    const out = renderCsv(rows);
    const lines = out.split('\n');
    expect(lines[0]).toBe('id,name,closed,idBoard');
    expect(lines[1]).toBe('a1,First,false,b1');
    expect(lines[2]).toBe('a2,"Second, with comma",true,b1');
  });

  it('honors explicit fields', () => {
    const out = renderCsv(rows, ['name']);
    expect(out).toBe('name\nFirst\n"Second, with comma"');
  });

  it('quotes embedded quotes', () => {
    const out = renderCsv([{ x: 'has "inner" quotes' }]);
    expect(out).toBe('x\n"has ""inner"" quotes"');
  });

  it('returns empty string for empty input', () => {
    expect(renderCsv([])).toBe('');
    expect(renderCsv(null)).toBe('');
  });
});

describe('renderTable', () => {
  it('renders a header and rows', () => {
    const out = renderTable(rows);
    expect(out).toContain('id');
    expect(out).toContain('name');
    expect(out).toContain('First');
    expect(out).toContain('Second, with comma');
  });

  it('reports "(no results)" for empty input', () => {
    const out = renderTable([]);
    expect(out).toMatch(/no results/);
  });

  it('renders a single object as one row', () => {
    const out = renderTable({ id: 'x1', name: 'Alone' });
    expect(out).toContain('x1');
    expect(out).toContain('Alone');
  });
});
