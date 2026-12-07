// Guards the project's hard constraints: one self-contained index.html,
// valid inline JavaScript, and no network requests of any kind.
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const html = readFileSync('index.html', 'utf8');
const errors = [];
const check = (ok, msg) => { if (ok) console.log(`ok   ${msg}`); else { console.log(`FAIL ${msg}`); errors.push(msg); } };

check(/^<!DOCTYPE html>/i.test(html), 'starts with <!DOCTYPE html>');
check(/<html[^>]*\blang=/i.test(html), '<html> declares a lang attribute');
check(/<title>[^<]+<\/title>/i.test(html), 'has a non-empty <title>');
check(/<meta[^>]+name="viewport"/i.test(html), 'has a viewport meta tag');

const forbidden = [
  [/<script[^>]+\bsrc=/i, 'external <script src>'],
  [/<link[^>]+\bhref=/i, 'external <link href>'],
  [/@import/i, 'CSS @import'],
  [/\burl\(\s*['"]?(https?:)?\/\//i, 'remote CSS url()'],
  [/\b(src|href)=["']?(https?:)?\/\//i, 'remote src/href'],
  [/\bfetch\s*\(/, 'fetch()'],
  [/XMLHttpRequest|WebSocket|EventSource|sendBeacon/, 'network API'],
];
for (const [re, what] of forbidden) check(!re.test(html), `no ${what}`);

const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
check(scripts.length > 0, 'contains inline game script');
const dir = mkdtempSync(join(tmpdir(), 'rbb-'));
scripts.forEach((src, i) => {
  const file = join(dir, `script-${i}.js`);
  writeFileSync(file, src);
  try { execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' }); check(true, `inline script #${i + 1} parses`); }
  catch (e) { console.log(String(e.stderr)); check(false, `inline script #${i + 1} parses`); }
});

if (errors.length) { console.log(`\n${errors.length} check(s) failed`); process.exit(1); }
console.log('\nAll checks passed');
