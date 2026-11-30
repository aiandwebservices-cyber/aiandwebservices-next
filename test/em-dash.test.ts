import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import ts from 'typescript';
import { expect } from './expect.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIRS = ['app', 'components', 'content/tiers', 'lib'];
const SOURCE = /\.(jsx?|tsx?|css)$/;

function files(dir: string): string[] {
  return readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = join(dir, e.name);
    if (e.isDirectory()) return files(rel);
    return SOURCE.test(e.name) ? [rel] : [];
  });
}

/** Lines that hold an em dash outside a comment, as `path:line`. */
export function emDashesOutsideComments(rel: string): string[] {
  const text = readFileSync(join(ROOT, rel), 'utf8');
  if (!text.includes('—')) return [];
  const lineOf = (pos: number) => text.slice(0, pos).split('\n').length;
  if (rel.endsWith('.css')) {
    const code = text.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
    return [...code.matchAll(/—/g)].map((m) => `${rel}:${lineOf(m.index ?? 0)}`);
  }
  const jsx = /\.(jsx|tsx)$/.test(rel);
  const src = ts.createSourceFile(rel, text, ts.ScriptTarget.Latest, true, jsx ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  // Tokens hold code and copy. Text between tokens is whitespace or comments.
  // CSS comments inside template literals (<style>{`...`}</style>) count as comments too.
  const tokens: Array<[number, number]> = [];
  const isDoc = (k: ts.SyntaxKind) => k >= ts.SyntaxKind.FirstJSDocNode && k <= ts.SyntaxKind.LastJSDocNode;
  const visit = (node: ts.Node) => {
    if (isDoc(node.kind)) return;
    const kids = node.getChildren(src);
    if (kids.length > 0) return kids.forEach(visit);
    const start = node.getStart(src);
    const body = text.slice(start, node.getEnd());
    let from = 0;
    for (const c of body.matchAll(/\/\*[\s\S]*?\*\//g)) {
      if (node.kind < ts.SyntaxKind.FirstTemplateToken || node.kind > ts.SyntaxKind.LastTemplateToken) break;
      tokens.push([start + from, start + (c.index ?? 0)]);
      from = (c.index ?? 0) + c[0].length;
    }
    tokens.push([start + from, node.getEnd()]);
  };
  visit(src);
  const out: string[] = [];
  for (const m of text.matchAll(/—/g)) {
    const pos = m.index ?? 0;
    if (tokens.some(([a, b]) => pos >= a && pos < b)) out.push(`${rel}:${lineOf(pos)}`);
  }
  return [...new Set(out)];
}

describe('copy has no em dashes', () => {
  it('finds no em dash outside code comments in site source', () => {
    const hits = DIRS.flatMap(files).flatMap(emDashesOutsideComments);
    expect(hits).toEqual([]);
  });
});
