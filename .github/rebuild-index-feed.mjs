// Rebuild posts/index.json and feed.xml from every post's frontmatter. Run by the GitHub Action
// rebuild-index-feed.yml on each push that changes a post, so a hand-written post (or any other)
// is listed on the blog and in RSS without a separate step. Same output as scripts/rebuild-index.ts
// and scripts/rebuild-feed.ts (scripts/ is git-ignored, so the Action cannot use those).
// Usage: node .github/rebuild-index-feed.mjs   (from the repo root; no dependencies)
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const POSTS = path.join(ROOT, 'posts');

function meta(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i === -1) continue;
    out[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, '');
  }
  return out.slug ? out : null;
}

const entries = fs.readdirSync(POSTS).filter((f) => f.endsWith('.md'))
  .map((f) => meta(fs.readFileSync(path.join(POSTS, f), 'utf-8'))).filter(Boolean)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

fs.writeFileSync(path.join(POSTS, 'index.json'), JSON.stringify(entries, null, 2));

const base = 'https://starithm.ai';
const items = entries.slice(0, 50).map((e) => `
    <item>
      <title><![CDATA[${e.title || ''}]]></title>
      <link>${base}/blog/posts/${e.slug}</link>
      <guid isPermaLink="true">${base}/blog/posts/${e.slug}</guid>
      <pubDate>${new Date(e.date).toUTCString()}</pubDate>
      <description><![CDATA[${e.excerpt || ''}]]></description>
      <category><![CDATA[${e.category || 'Astronomy'}]]></category>
      ${e.arxiv_url ? `<source url="${e.arxiv_url}">arXiv</source>` : ''}
    </item>`).join('');

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Starithm Blog</title>
    <link>${base}/blog</link>
    <description>Real-time astronomy research summaries — gamma-ray bursts, gravitational waves, X-ray transients, fast radio bursts, and multi-messenger astronomy.</description>
    <language>en-us</language>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml"/>
    <image>
      <url>${base}/logo_without_name.png</url>
      <title>Starithm Blog</title>
      <link>${base}/blog</link>
    </image>${items}
  </channel>
</rss>`;
fs.writeFileSync(path.join(ROOT, 'feed.xml'), feed);
console.log(`index.json: ${entries.length} posts; feed.xml: ${Math.min(entries.length, 50)} items`);
