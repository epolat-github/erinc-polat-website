import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

// Keeps sitemap `lastModified` honest without manual dates.
// Each sitemap path gets a fingerprint of the content it shows; when the fingerprint changes,
// that path's date moves to today. Unchanged paths keep their date.
//   node scripts/generate-content-dates.mjs          update src/data/content-dates.json
//   node scripts/generate-content-dates.mjs --check  exit 1 if the file is out of date
const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const outputUrl = new URL('../src/data/content-dates.json', import.meta.url);
const locales = ['en', 'tr'];

// Page chrome (navbar, footer, consent banner, accessibility labels) is shared and is not page content.
const namespaces = {
    '': ['home_metadata', 'welcome_section', 'who_am_i_section', 'process_section', 'my_works_section',
        'my_work_card', 'contact_header', 'contact_form', 'structured_data'],
    '/projects': ['projects', 'project_list'],
    project: ['project_details', 'projects', 'structured_data'],
    '/privacy': ['privacy'],
};

const messages = Object.fromEntries(await Promise.all(locales.map(async (locale) =>
    [locale, JSON.parse(await read(`src/locales/${locale}.json`))])));

// Project data files are TypeScript; each project's source text runs from its `slug:` to the next one.
const projectChunks = Object.fromEntries(await Promise.all(locales.map(async (locale) => {
    const source = await read(`src/data/projects.${locale}.ts`);
    const starts = [...source.matchAll(/slug:\s*"([^"]+)"/g)];
    return [locale, starts.map((match, index) => ({
        slug: match[1],
        text: source.slice(match.index, starts[index + 1]?.index ?? source.length),
    }))];
})));
const slugs = projectChunks.en.map(({ slug }) => slug);

const pick = (keys) => locales.map((locale) => keys.map((key) => [locale, key, messages[locale][key]]));
const allProjects = locales.map((locale) => projectChunks[locale].map(({ text }) => text));
const projectText = (slug) => locales.map((locale) =>
    projectChunks[locale].find((chunk) => chunk.slug === slug)?.text ?? '');

const inputs = {
    '': [pick(namespaces['']), allProjects],
    '/projects': [pick(namespaces['/projects']), allProjects],
    ...Object.fromEntries(slugs.map((slug) =>
        [`/projects/${slug}`, [pick(namespaces.project), projectText(slug)]])),
    '/privacy': [pick(namespaces['/privacy'])],
};

const fingerprint = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 16);
let previous = {};
try {
    previous = JSON.parse(await readFile(outputUrl, 'utf8'));
} catch {
    // First run: every path starts today.
}

const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const next = {};
const changed = [];
for (const [path, value] of Object.entries(inputs)) {
    const hash = fingerprint(value);
    const kept = previous[path]?.hash === hash;
    next[path] = { hash, updatedAt: kept ? previous[path].updatedAt : today };
    if (!kept) changed.push(path || '/');
}
const removed = Object.keys(previous).filter((path) => !(path in next));

if (process.argv.includes('--check')) {
    if (changed.length || removed.length) {
        console.error(`Content dates are stale (${[...changed, ...removed].join(', ')}). Run: yarn content:dates`);
        process.exit(1);
    }
    console.log('Content dates are up to date.');
} else {
    if (changed.length || removed.length) {
        await writeFile(outputUrl, `${JSON.stringify(next, null, 2)}\n`);
        console.log(`Content dates updated: ${[...changed, ...removed].join(', ')}`);
    } else {
        console.log('Content dates unchanged.');
    }
}
