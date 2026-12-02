// Imports podcast episodes, articles and the Privacy/Terms pages from the old
// WordPress site into Astro content collections, and downloads their images.
// Re-runnable: overwrites src/content/{podcast,articles,legal}.
//   node scripts/import-wordpress.mjs
import { mkdir, writeFile, rm, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const SITE = 'https://natekennedy.com';
const API = `${SITE}/wp-json/wp/v2`;
const ROOT = new URL('..', import.meta.url).pathname;
const PODCAST_CAT = 4;
const LEGAL_PAGES = ['privacy', 'terms'];

const getJSON = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
};

// --- text helpers ---------------------------------------------------------
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };
const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m);
const stripTags = (s) => s.replace(/<[^>]+>/g, '');
const plain = (html) => decode(stripTags(html)).replace(/\s+/g, ' ').trim().replace(/:$/, '');

// --- images -----------------------------------------------------------------
const UPLOAD_RE = /https?:\/\/(?:www\.)?natekennedy\.com(\/wp-content\/uploads\/[^"'\s)?]+)/g;
const downloaded = new Set();
// path: /wp-content/uploads/... on the old site; dest defaults to the same path under public/.
async function download(path, destRel = join('public', path)) {
  const dest = join(ROOT, decodeURIComponent(destRel));
  if (downloaded.has(dest)) return;
  downloaded.add(dest);
  try { await access(dest); return; } catch {}
  const res = await fetch(SITE + path);
  if (!res.ok) { console.warn(`  ! image ${res.status} ${path}`); return; }
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
}

// --- HTML cleanup -----------------------------------------------------------
function clean(html) {
  let h = html;
  // Buzzsprout player: removed here, rendered by the episode template.
  h = h.replace(/<div id="buzzsprout-player-\d+"><\/div>\s*<script[^>]*buzzsprout[^>]*><\/script>/g, '');
  h = h.replace(/<script[\s\S]*?<\/script>/g, '');
  // OptimizePress stores video embeds base64-encoded in a placeholder image's alt.
  h = h.replace(/<img[^>]*video_placeholder\.png[^>]*alt="([A-Za-z0-9+/=]+)"[^>]*>/g, (_, b64) =>
    Buffer.from(b64, 'base64').toString('utf8'));
  h = h.replace(/<!--[\s\S]*?-->/g, '');
  h = h.replace(/\s(?:style|class|id|srcset|sizes|data-[\w-]+|loading|decoding)="[^"]*"/g, '');
  h = h.replace(/<\/?(?:div|span|figure|figcaption)>/g, '\n');
  h = h.replace(/<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/g, '');
  h = h.replace(/^\s*<\/p>/, '');
  h = h.replace(/&nbsp;/g, ' ');
  // Absolute site links → root-relative so they stay on the new site.
  h = h.replace(UPLOAD_RE, '$1');
  h = h.replace(/https?:\/\/(?:www\.)?natekennedy\.com\//g, '/');
  // Links to other sites open in a new tab.
  h = h.replace(/<a\s([^>]*?)href="(https?:\/\/[^"]+)"([^>]*)>/g, (_, pre, url, post) => {
    const rest = `${pre}${post}`.replace(/\s*(?:target|rel)="[^"]*"/g, '').trim();
    return `<a href="${url}" target="_blank" rel="noopener noreferrer"${rest ? ' ' + rest : ''}>`;
  });
  // One raw HTML block: no indentation (code blocks) and no blank lines
  // (which would end the block and let Markdown re-wrap text).
  return h.split('\n').map((l) => l.trim()).filter(Boolean).join('\n') + '\n';
}

const buzzsprout = (html) => {
  const m = html.match(/buzzsprout\.com\/(\d+)\/(\d+)\.js/);
  return m ? { show: m[1], episode: m[2] } : undefined;
};

const frontmatter = (data) =>
  '---\n' +
  Object.entries(data)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join('\n') +
  '\n---\n\n';

async function imagesIn(html) {
  for (const m of html.matchAll(UPLOAD_RE)) await download(m[1]);
}

// --- run --------------------------------------------------------------------
const categories = Object.fromEntries(
  (await getJSON(`${API}/categories?per_page=100&_fields=id,slug,name`)).map((c) => [c.id, c]),
);
const posts = await getJSON(`${API}/posts?per_page=100&status=publish&_embed=wp:featuredmedia`);
console.log(`Fetched ${posts.length} posts`);

await rm(join(ROOT, 'src/assets/wp'), { recursive: true, force: true });
for (const dir of ['podcast', 'articles', 'legal']) {
  await rm(join(ROOT, 'src/content', dir), { recursive: true, force: true });
  await mkdir(join(ROOT, 'src/content', dir), { recursive: true });
}

let podcastCount = 0, articleCount = 0;
for (const p of posts) {
  const raw = p.content.rendered;
  const featured = p._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const imageMatch = featured && [...featured.matchAll(UPLOAD_RE)][0];
  // Featured image → src/assets/wp (optimized by Astro); inline images → public.
  const featuredPath = imageMatch?.[1];
  const assetPath = featuredPath?.replace('/wp-content/uploads/', '/');
  if (assetPath) await download(featuredPath, join('src/assets/wp', assetPath));
  const image = assetPath ? decodeURIComponent(`../../assets/wp${assetPath}`) : undefined;
  await imagesIn(raw);

  // Old URL is /<primary-category>/<slug>; keep it.
  const section = new URL(p.link).pathname.split('/').filter(Boolean)[0];
  const isPodcast = p.categories.includes(PODCAST_CAT);
  const data = {
    title: plain(p.title.rendered),
    date: p.date,
    excerpt: plain(p.excerpt.rendered).replace(/\s*\[…\]$/, '…').replace(/…+$/, '…'),
    image,
    ...(isPodcast
      ? { buzzsprout: buzzsprout(raw) }
      : { section, category: categories[p.categories[0]]?.name }),
  };
  const dir = isPodcast ? 'podcast' : 'articles';
  await writeFile(join(ROOT, 'src/content', dir, `${p.slug}.md`), frontmatter(data) + clean(raw));
  isPodcast ? podcastCount++ : articleCount++;
}

for (const slug of LEGAL_PAGES) {
  const [page] = await getJSON(`${API}/pages?slug=${slug}&_fields=title,content,modified`);
  await imagesIn(page.content.rendered);
  await writeFile(
    join(ROOT, 'src/content/legal', `${slug}.md`),
    frontmatter({ title: plain(page.title.rendered), updated: page.modified }) + clean(page.content.rendered),
  );
}

console.log(`Wrote ${podcastCount} episodes, ${articleCount} articles, ${LEGAL_PAGES.length} legal pages, ${downloaded.size} images`);
