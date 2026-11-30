#!/usr/bin/env node
// Pulls the save-location data from saveeditors.org and writes data/save-locations.json,
// data/save-locations.csv (one row per game and platform), data/save-tools.csv (one row per tool)
// and the table in README.md. Run by .github/workflows/sync.yml once a day; safe to run by hand
// (SOURCE_FILE=path reads a local copy).
import { readFileSync, writeFileSync } from 'node:fs';

const SOURCE = 'https://saveeditors.org/_d/save-locations/all';

let body;
if (process.env.SOURCE_FILE) body = JSON.parse(readFileSync(process.env.SOURCE_FILE, 'utf8'));
else {
  const res = await fetch(SOURCE, { headers: { 'user-agent': 'game-save-locations-sync (+https://github.com/wangxiaoxiang5599/game-save-locations)' } });
  if (!res.ok) throw new Error(`${SOURCE}: HTTP ${res.status}`);
  body = await res.json();
}
const { games, updated } = body;
if (!Array.isArray(games) || games.length < 10) throw new Error(`${SOURCE}: too few rows (${games?.length})`);

const rows = [...games].sort((a, b) => a.name.localeCompare(b.name));
writeFileSync('data/save-locations.json', JSON.stringify(rows, null, 2) + '\n');

const cell = (v) => {
  const s = v == null ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = (cols, list) => [cols.join(','), ...list.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\n') + '\n';
const working = (g) => g.tools.filter((t) => !t.ours && t.status === 'Works').length;

writeFileSync('data/save-locations.csv', csv(
  ['game', 'slug', 'platform', 'path', 'files', 'engine', 'developer', 'released', 'save_format', 'edit_in_browser', 'working_tools', 'url'],
  rows.flatMap((g) => g.paths.map((p) => ({
    game: g.name, slug: g.slug, platform: p.platform, path: p.path, files: g.files.join(' | '), engine: g.engine,
    developer: g.developer, released: g.released, save_format: g.save_format, edit_in_browser: g.edit_in_browser,
    working_tools: working(g), url: g.url,
  }))),
));
writeFileSync('data/save-tools.csv', csv(
  ['game', 'slug', 'tool', 'url', 'status', 'type', 'author', 'last_updated'],
  rows.flatMap((g) => g.tools.map((t) => ({ game: g.name, slug: g.slug, tool: t.name, url: t.url, status: t.status, type: t.type, author: t.author, last_updated: t.last_updated }))),
));

// README table between the markers.
const md = (s) => String(s).replace(/\|/g, '\\|');
const code = (s) => '`' + String(s).replace(/`/g, "'").replace(/\|/g, '\\|') + '`';
const edit = (g) => {
  if (g.edit_in_browser) return '**Edit in browser**';
  const w = working(g), n = g.tools.filter((t) => !t.ours).length;
  return w ? `${w} working tool${w > 1 ? 's' : ''}` : n ? `${n} tool${n > 1 ? 's' : ''} (unverified)` : '';
};
const first = (g) => g.paths.find((p) => /^Windows/.test(p.platform)) || g.paths[0];
const platforms = [...new Set(rows.flatMap((g) => g.paths.map((p) => p.platform)))];
const list = [
  `**${rows.length} games**, ${rows.reduce((n, g) => n + g.paths.length, 0)} save paths across ${platforms.length} platforms, ${rows.filter((g) => g.edit_in_browser).length} editable in the browser. Last synced from saveeditors.org on ${updated}.`,
  '',
  'Windows paths are shown here; macOS, Steam Deck / Linux, emulator and console paths are in the data files and on each game\'s page.',
  '',
  '| Game | Save folder | Files | Edit |',
  '|---|---|---|---|',
  ...rows.map((g) => {
    const p = first(g);
    return `| [${md(g.name)}](${g.url}) | ${code(p.path)}${/^Windows$/.test(p.platform) ? '' : ` (${md(p.platform)})`} | ${g.files.map(code).join(', ')} | ${edit(g)} |`;
  }),
].join('\n');
const readme = readFileSync('README.md', 'utf8');
const out = readme.replace(/<!-- list:start -->[\s\S]*<!-- list:end -->/, `<!-- list:start -->\n${list}\n<!-- list:end -->`);
if (out === readme && !readme.includes(list)) throw new Error('README markers missing');
writeFileSync('README.md', out);
console.log(`${rows.length} games, updated ${updated}`);
