const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const root = path.join(__dirname, '..');
const buildContext = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'builds.js'), 'utf8'), buildContext);
const projects = buildContext.window.BUILDWATCH_DATA.projects;
const locales = ['fr', 'ar', 'zh', 'ru', 'pt-BR', 'it', 'es', 'de', 'ja', 'ko'];
const projectCopy = projects.flatMap((project) => [
    project.desc,
    project.details,
    ...project.pros,
    ...project.cons,
].filter(Boolean));

test('all supported locales include complete translations for build descriptions and pros/cons', () => {
    for (const locale of locales) {
        const translations = JSON.parse(fs.readFileSync(path.join(root, 'translations', `${locale}.json`), 'utf8'));
        for (const source of projectCopy) {
            assert.ok(Object.hasOwn(translations, source), `${locale} is missing: ${source}`);
        }
    }
});

test('translations preserve technical terms and repository names', () => {
    const terms = ['NVIDIA', 'AMD', 'Linux', 'FPS', 'Stability', 'DLSS', 'GTA VI'];
    for (const locale of locales) {
        const translations = JSON.parse(fs.readFileSync(path.join(root, 'translations', `${locale}.json`), 'utf8'));
        for (const source of projectCopy) {
            const translated = translations[source];
            for (const term of terms) {
                if (source.includes(term)) assert.ok(translated.includes(term), `${locale} changed ${term} in: ${source}`);
            }
            for (const project of projects) {
                if (source.includes(project.name)) {
                    assert.ok(translated.includes(project.name), `${locale} changed ${project.name} in: ${source}`);
                }
            }
        }
    }
});

test('translated project details keep trusted release links intact', () => {
    for (const locale of locales) {
        const translations = JSON.parse(fs.readFileSync(path.join(root, 'translations', `${locale}.json`), 'utf8'));
        for (const project of projects) {
            const sourceLink = project.details.match(/<a href="(https:\/\/[^"]+)" target="_blank" rel="noopener noreferrer">/);
            if (!sourceLink) continue;
            const translatedLink = translations[project.details].match(/<a href="(https:\/\/[^"]+)" target="_blank" rel="noopener noreferrer">/);
            assert.ok(translatedLink, `${locale} removed the release link from ${project.name}`);
            assert.equal(translatedLink[1], sourceLink[1], `${locale} changed the release link for ${project.name}`);
        }
    }
});
