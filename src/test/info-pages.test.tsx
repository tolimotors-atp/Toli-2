import { expect, it } from 'vitest';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { infoPages } from '@/lib/info-pages';
import { pages } from '../../seo.config';
import { sitePages } from '../../tools/site-pages';

const words = (p: (typeof infoPages)[string]) => [p.intro, ...p.sections.flatMap(s => s.p)].join(' ').split(/\s+/).length;

it('every content page has real text and unique titles, descriptions and paragraphs', () => {
  const entries = Object.entries(infoPages);
  expect(entries.length).toBeGreaterThanOrEqual(9);
  for (const [path, p] of entries) {
    expect(pages[path], path).toBeDefined();
    if (path.startsWith('/guides/')) expect(words(p), path).toBeGreaterThan(250);
    else if (path !== '/guides') expect(words(p), path).toBeGreaterThan(100); // /guides is a hub whose links carry text
  }
  const unique = (xs: string[]) => expect(new Set(xs).size).toBe(xs.length);
  unique(entries.map(([, p]) => p.title));
  unique(entries.map(([, p]) => p.description));
  unique(entries.flatMap(([, p]) => p.sections.flatMap(s => s.p)));
});
it('static HTML for a guide carries its full text and is in the sitemap', () => {
  const out = mkdtempSync(join(tmpdir(), 'toli-'));
  writeFileSync(join(out, 'index.html'), '<html><head><title>x</title><!-- page-metadata --></head><body><div id="root"></div></body></html>');
  const plugin = sitePages('https://example.com/') as any;
  plugin.configResolved({ base: '/', root: out, build: { outDir: '.' } });
  plugin.writeBundle({ dir: out });
  const html = readFileSync(join(out, 'guides/car-battery-care/index.html'), 'utf8');
  expect(html).toContain('Early warning signs');
  expect(html.replace(/<[^>]+>/g, ' ').split(/\s+/).length).toBeGreaterThan(250);
  expect(readFileSync(join(out, 'sitemap.xml'), 'utf8')).toContain('https://example.com/guides/car-battery-care/');
});
