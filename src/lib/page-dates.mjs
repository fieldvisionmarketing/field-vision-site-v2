// First-published and last-edited dates for each page, read from git history
// at build time. Feeds dateModified in schema and lastmod in the sitemap, so
// both change only when a page's own source file changes.
import { execFileSync } from 'node:child_process';

const SOURCES = [
  (p) => `src/content${p}.md`,
  (p) => `src/content${p}.mdx`,
  (p) => `src/pages${p}.astro`,
  (p) => `src/pages${p}/index.astro`,
];

let history;

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
}

function loadHistory() {
  const map = new Map();
  try {
    // A shallow clone would report the same wrong date for every file.
    if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') {
      console.warn('[page-dates] shallow clone, page dates left out');
      return map;
    }
    const log = git('log', '--format=%x00%cI', '--name-only', '--', 'src/content', 'src/pages');
    for (const entry of log.split('\0').slice(1)) {
      const [date, ...files] = entry.split('\n').filter(Boolean);
      const iso = new Date(date).toISOString();
      for (const file of files) {
        const known = map.get(file);
        if (known) known.published = iso;
        else map.set(file, { published: iso, modified: iso });
      }
    }
  } catch (err) {
    console.warn('[page-dates] git history unavailable, page dates left out:', err.message);
  }
  return map;
}

/** @param {string} pathname @returns {{ published?: string, modified?: string }} */
export function pageDates(pathname) {
  history ??= loadHistory();
  const path = decodeURIComponent(pathname).replace(/\/$/, '');
  for (const source of SOURCES) {
    const found = history.get(source(path));
    if (found) return found;
  }
  return {};
}
