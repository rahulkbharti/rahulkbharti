import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITE_URL = 'https://rahulkbharti.github.io/rahulkbharti';
const AUTHOR = 'Rahul Bharti';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
const TODAY = new Date().toISOString().slice(0, 10);

const escapeHtml = (str) =>
    str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

const decodeEntities = (str) =>
    str
        .replace(/\\'/g, "'")
        .replace(/\\"/g, '"')
        .replace(/\\n/g, ' ');

/** Extracts exported array entries from simple TypeScript data files without extra deps. */
function extractEntries(filePath, sectionMarker) {
    const raw = readFileSync(filePath, 'utf8');
    const start = raw.indexOf(sectionMarker);
    if (start === -1) return [];
    const slice = raw.slice(start);
    const arrayEnd = slice.indexOf('\n];');
    const body = arrayEnd === -1 ? slice : slice.slice(0, arrayEnd);

    const blocks = body.split(/\n\s*\{\s*\n/).slice(1);
    const pick = (block, key) => {
        const single = block.match(new RegExp(`${key}:\\s*'((?:\\\\'|[^'])*)'`));
        if (single) return decodeEntities(single[1]);
        const multiline = block.match(new RegExp(`${key}:\\s*\\r?\\n\\s*'((?:\\\\'|[^'])*)'`));
        return multiline ? decodeEntities(multiline[1]) : undefined;
    };
    const pickAsset = (block, key) => {
        const m = block.match(new RegExp(`${key}:\\s*(?:\\[\\s*)?asset\\('([^']+)'\\)`));
        return m ? `${SITE_URL}/${encodeURI(m[1])}` : undefined;
    };

    return blocks
        .map((block) => ({
            slug: pick(block, 'slug'),
            title: pick(block, 'title'),
            description: pick(block, 'overview') ?? pick(block, 'excerpt'),
            date: pick(block, 'date'),
            image: pickAsset(block, 'cover') ?? pickAsset(block, 'images'),
        }))
        .filter((entry) => Boolean(entry.slug && entry.title));
}

const projects = extractEntries(join(ROOT, 'src/data/projects.ts'), 'export const PROJECTS');
const posts = extractEntries(join(ROOT, 'src/data/blog.ts'), 'export const POSTS');

const routes = [
    {
        path: '/',
        title: `${AUTHOR} — Software Developer · Full Stack, SaaS & AI`,
        description:
            'Rahul Bharti is a Software Developer who builds full-stack web products end to end — SaaS MVPs, multi-tenant ERPs, Node.js APIs, PostgreSQL data models, WebRTC/FFmpeg video pipelines, and AI features.',
        priority: '1.0',
        changefreq: 'weekly',
        type: 'website',
        heading: 'Rahul Bharti — Software Developer · Full Stack, SaaS & AI',
        summary:
            'I design the APIs, model the data and scale the services — then ship the interface on top. Multi-tenant SaaS, video pipelines, realtime apps and AI features, built end to end.',
    },
    {
        path: '/projects',
        title: `Projects · ${AUTHOR}`,
        description: `All ${projects.length} full-stack, backend, realtime video, and AI projects by ${AUTHOR} — mapped across UI, API, Data, Realtime, AI, and Infra.`,
        priority: '0.9',
        changefreq: 'monthly',
        type: 'website',
        heading: `Projects (${projects.length})`,
        summary: `Every documented repo and case study by ${AUTHOR}, filterable by stack layer.`,
    },
    {
        path: '/about',
        title: `About · ${AUTHOR}`,
        description: `About ${AUTHOR} — Software Developer at Nexteir Technologies, founder of LibSpace multi-tenant ERP, and builder of realtime and AI products.`,
        priority: '0.8',
        changefreq: 'monthly',
        type: 'website',
        heading: `About ${AUTHOR}`,
        summary:
            'Software Developer at Nexteir Technologies and founder of LibSpace, a paying multi-tenant library ERP.',
    },
    {
        path: '/blog',
        title: `Writing · ${AUTHOR}`,
        description: `Long-form engineering notes and tutorials by ${AUTHOR} on backend architecture, multi-tenancy, video pipelines, and machine learning.`,
        priority: '0.8',
        changefreq: 'monthly',
        type: 'website',
        heading: 'Writing — Notes from the workbench',
        summary: 'Deep-dive technical explanations on systems, algorithms, and full-stack architecture.',
    },
    ...projects.map((project) => ({
        path: `/projects/${project.slug}`,
        title: `${project.title} · ${AUTHOR}`,
        description: project.description ?? `Case study for ${project.title} built by ${AUTHOR}.`,
        image: project.image ?? DEFAULT_OG_IMAGE,
        priority: '0.7',
        changefreq: 'monthly',
        type: 'article',
        heading: project.title,
        summary: project.description ?? '',
    })),
    ...posts.map((post) => ({
        path: `/blog/${post.slug}`,
        title: `${post.title} · ${AUTHOR}`,
        description: post.description ?? `${post.title} by ${AUTHOR}.`,
        image: post.image ?? DEFAULT_OG_IMAGE,
        lastmod: post.date ?? TODAY,
        priority: '0.7',
        changefreq: 'monthly',
        type: 'article',
        heading: post.title,
        summary: post.description ?? '',
    })),
];

const routeUrl = (path) => {
    const clean = path.replace(/^\/+|\/+$/g, '');
    return clean ? `${SITE_URL}/${clean}/` : `${SITE_URL}/`;
};

const replaceTag = (html, pattern, replacement) =>
    pattern.test(html) ? html.replace(pattern, replacement) : html;

const baseHtml = readFileSync(join(DIST, 'index.html'), 'utf8');

for (const route of routes) {
    if (route.path === '/') continue; // root dist/index.html is already up to date.

    const url = routeUrl(route.path);
    const title = escapeHtml(route.title);
    const desc = escapeHtml(route.description);
    const image = escapeHtml(route.image ?? DEFAULT_OG_IMAGE);

    let html = baseHtml;
    html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
    html = replaceTag(
        html,
        /<meta name="description"[\s\S]*?\/>/i,
        `<meta name="description" content="${desc}" />`,
    );
    html = replaceTag(
        html,
        /<link rel="canonical"[^>]*\/>/i,
        `<link rel="canonical" href="${url}" />`,
    );
    html = replaceTag(
        html,
        /<meta property="og:type"[^>]*\/>/i,
        `<meta property="og:type" content="${route.type}" />`,
    );
    html = replaceTag(
        html,
        /<meta property="og:title"[^>]*\/>/i,
        `<meta property="og:title" content="${title}" />`,
    );
    html = replaceTag(
        html,
        /<meta property="og:description"[\s\S]*?\/>/i,
        `<meta property="og:description" content="${desc}" />`,
    );
    html = replaceTag(
        html,
        /<meta property="og:url"[^>]*\/>/i,
        `<meta property="og:url" content="${url}" />`,
    );
    html = replaceTag(
        html,
        /<meta property="og:image"[^>]*\/>/i,
        `<meta property="og:image" content="${image}" />`,
    );
    html = replaceTag(
        html,
        /<meta name="twitter:title"[^>]*\/>/i,
        `<meta name="twitter:title" content="${title}" />`,
    );
    html = replaceTag(
        html,
        /<meta name="twitter:description"[\s\S]*?\/>/i,
        `<meta name="twitter:description" content="${desc}" />`,
    );
    html = replaceTag(
        html,
        /<meta name="twitter:image"[^>]*\/>/i,
        `<meta name="twitter:image" content="${image}" />`,
    );

    // Lightweight crawlable fallback before React hydrates.
    const noscript = `<noscript><main><h1>${escapeHtml(route.heading)}</h1><p>${escapeHtml(route.summary)}</p><p><a href="${SITE_URL}/">${AUTHOR}</a></p></main></noscript>`;
    html = html.replace('<div id="root"></div>', `<div id="root"></div>\n  ${noscript}`);

    const outDir = join(DIST, route.path.replace(/^\/+/, ''));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'index.html'), html, 'utf8');
}

const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map((route) => {
        const lastmod = route.lastmod ?? TODAY;
        return [
            '  <url>',
            `    <loc>${routeUrl(route.path)}</loc>`,
            `    <lastmod>${lastmod}</lastmod>`,
            `    <changefreq>${route.changefreq}</changefreq>`,
            `    <priority>${route.priority}</priority>`,
            '  </url>',
        ].join('\n');
    }),
    '</urlset>',
    '',
].join('\n');

writeFileSync(join(DIST, 'sitemap.xml'), sitemap, 'utf8');
console.log(
    `SEO build complete: ${routes.length} routes (${projects.length} projects, ${posts.length} posts) -> sitemap.xml + prerendered HTML`,
);
