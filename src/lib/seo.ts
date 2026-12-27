import { PROFILE } from '../data/profile';

export const SITE_URL = 'https://rahulkbharti.github.io/rahulkbharti';
export const BASE_TITLE = `${PROFILE.name} — ${PROFILE.role} · Full Stack, SaaS & AI`;
export const DEFAULT_DESCRIPTION =
    'Rahul Bharti is a Software Developer who builds full-stack web products end to end — SaaS MVPs, multi-tenant ERPs, Node.js APIs, PostgreSQL data models, WebRTC/FFmpeg video pipelines, and AI features.';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export interface PageMetaOptions {
    title?: string;
    description?: string;
    /** Route path relative to SITE_URL, e.g. "/projects" or "/about". */
    path?: string;
    type?: 'website' | 'article';
    image?: string;
    robots?: string;
}

const normalizeUrl = (path = '/') => {
    const clean = path.replace(/^\/+|\/+$/g, '');
    return clean ? `${SITE_URL}/${clean}/` : `${SITE_URL}/`;
};

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.content = content;
};

const upsertCanonical = (href: string) => {
    let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!el) {
        el = document.createElement('link');
        el.rel = 'canonical';
        document.head.appendChild(el);
    }
    el.href = href;
};

export function setPageMeta({
    title,
    description = DEFAULT_DESCRIPTION,
    path = '/',
    type = 'website',
    image = DEFAULT_OG_IMAGE,
    robots = 'index, follow',
}: PageMetaOptions = {}) {
    const fullTitle = title ? `${title} · ${PROFILE.name}` : BASE_TITLE;
    const url = normalizeUrl(path);
    const absoluteImage = /^https?:\/\//.test(image)
        ? image
        : `${SITE_URL}/${image.replace(/^\/rahulkbharti\//, '').replace(/^\/+/, '')}`;
    const safeImage = encodeURI(absoluteImage);

    document.title = fullTitle;
    upsertCanonical(url);
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', safeImage);

    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', safeImage);
}
