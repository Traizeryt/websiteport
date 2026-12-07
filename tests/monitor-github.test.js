'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');
const {
    applyRepositoryRenames,
    collectTimestampedPagesWithCursor,
    mergeFeed,
    parseNextLink,
    parseTrackedRepositories,
    pollRepository,
    requestJson,
    runMonitor,
} = require('../tools/monitor-github');

test('discovers tracked GitHub repositories from generated build data', async () => {
    const builds = await fs.readFile(path.join(__dirname, '..', 'builds.js'), 'utf8');
    const repositories = parseTrackedRepositories(builds);
    assert.ok(repositories.length > 0);
    assert.ok(repositories.includes('lobomfz/VIctory-xmem'));
    assert.ok(!repositories.includes('trustno1-coder/VIctory-NVIDIA'));
    assert.ok(repositories.includes('ByBogdy/victory-bogdy'));
    assert.ok(repositories.includes('eikkapine/jaxe'));
    assert.ok(repositories.includes('MahanYTT/VIctory-MA'));
    assert.ok(repositories.includes('lmaoroflexe/victory-lowmem'));
    assert.ok(repositories.includes('fauxn9/Project-Echidna'));

    const context = { window: {} };
    vm.runInNewContext(builds, context);
    const index = await fs.readFile(path.join(__dirname, '..', 'index.html'), 'utf8');
    const catalogHash = crypto.createHash('sha256')
        .update(JSON.stringify(context.window.BUILDWATCH_DATA, null, 2))
        .digest('hex')
        .slice(0, 12);
    assert.ok(index.includes(`<script src="builds.js?v=${catalogHash}"></script>`));
    const darner = context.window.BUILDWATCH_DATA.projects.find((project) => project.name === 'Darner');
    assert.equal(darner.url, 'https://git.gtahub.st/TrustNo1/Darner');

    const projects = context.window.BUILDWATCH_DATA.projects;
    assert.equal(JSON.stringify(projects.map((project) => project.name.toLowerCase()).slice(0, 3)), JSON.stringify(['victory-xmem', 'darner', 'revictory']));
    const supportsVendor = (project, vendor) => (Array.isArray(project.vendor) ? project.vendor : [project.vendor]).includes(vendor);
    const nvidia = projects.filter((project) => supportsVendor(project, 'nvidia'));
    assert.equal(JSON.stringify(nvidia.slice(0, 5).map((project) => [project.name.toLowerCase(), project.score])), JSON.stringify([
        ['darner', 83],
        ['mandy', 79],
        ['foxhound', 77],
        ['victory-ma', 76],
        ['leila', 74],
    ]));
    const amd = projects.filter((project) => supportsVendor(project, 'amd'));
    assert.equal(JSON.stringify(amd.slice(0, 5).map((project) => [project.name.toLowerCase(), project.score])), JSON.stringify([
        ['victory-xmem', 84],
        ['revictory', 82],
        ['jaxe', 72],
        ['vesper', 70],
        ['victory bogdy', 60],
    ]));
    assert.equal(darner.vendor, 'nvidia');
    assert.equal(darner.score, 83);
    assert.equal(darner.metrics.graphics, '85%');
    assert.equal(darner.metrics.story, 'N/A');
    // Removed: no GitHub repo and no mirror.
    assert.ok(!projects.some((project) => ['asda-nvidia', 'victory-nvidia'].includes(project.name.toLowerCase())));
    assert.equal(nvidia.find((project) => project.name === 'Leila').metrics.stability, '68%');
    assert.equal(nvidia.find((project) => project.name === 'Leila').metrics.graphics, '75%');
    assert.equal(nvidia.find((project) => project.name === 'Miranda').metrics.graphics, '70%');
    const jaxe = amd.find((project) => project.name === 'JAXE');
    assert.ok(jaxe);
    assert.equal(jaxe.url, 'https://github.com/eikkapine/jaxe');
    assert.equal(jaxe.avatar, 'https://github.com/traizer2.png?size=88');
    assert.equal(jaxe.score, 72);
    assert.equal(JSON.stringify(jaxe.vendor), JSON.stringify(['nvidia', 'amd']));
    assert.equal(jaxe.status, 'Playable');
    assert.equal(jaxe.verified, true);
    assert.equal(jaxe.metrics.fps, '13');
    assert.equal(jaxe.metrics.stability, '60%');
    assert.equal(jaxe.metrics.graphics, '80%');
    assert.equal(jaxe.metrics.story, 'N/A');
    assert.equal(jaxe.details, 'Further tests to be made.');
    assert.ok(!jaxe.cons.some((con) => /open-world average falls to 20(?:\.3)? FPS/i.test(con)));
});

test('extracts the next page from GitHub pagination links', () => {
    assert.equal(
        parseNextLink('<https://api.github.com/repos/a/b/forks?page=2>; rel="next", <https://api.github.com/repos/a/b/forks?page=3>; rel="last"'),
        'https://api.github.com/repos/a/b/forks?page=2',
    );
    assert.equal(parseNextLink(null), null);
});

test('retries rate-limited GitHub requests before failing', async () => {
    let attempts = 0;
    const response = await requestJson('https://api.github.com/test', {
        token: 'test-token',
        fetchImpl: async () => {
            attempts += 1;
            return attempts === 1
                ? new Response('rate limited', { status: 429, headers: { 'retry-after': '1' } })
                : new Response('{"ok":true}', { status: 200 });
        },
        sleepImpl: async () => {},
    });
    assert.equal(attempts, 2);
    assert.deepEqual(await response.json(), { ok: true });
});

test('paginates through same-time records and deduplicates cursor IDs', async () => {
    const pages = [
        [
            { id: 3, created_at: '2026-12-01T10:00:00Z' },
            { id: 2, created_at: '2026-12-01T10:00:00Z' },
        ],
        [{ id: 1, created_at: '2026-12-01T09:00:00Z' }],
    ];
    let requests = 0;
    const result = await collectTimestampedPagesWithCursor(
        'owner/repo',
        'forks',
        { timestamp: '2026-12-01T10:00:00Z', idsAtTimestamp: ['2'] },
        (item) => item.created_at,
        (item) => item.id,
        {
            token: 'test-token',
            fetchImpl: async () => {
                const index = requests++;
                const headers = index === 0
                    ? { link: '<https://api.github.com/next-page>; rel="next"' }
                    : {};
                return new Response(JSON.stringify(pages[index]), { status: 200, headers });
            },
        },
        { sort: 'newest' },
    );
    assert.equal(requests, 2);
    assert.deepEqual(result.newlySeen.map((item) => item.id), [3]);
    assert.deepEqual(result.cursor, {
        timestamp: '2026-12-01T10:00:00Z',
        idsAtTimestamp: ['3', '2'],
    });
});

test('a first-run baseline records cursors without surfacing existing events', async () => {
    const feed = { schemaVersion: 1, events: [], repositories: {} };
    const update = {
        state: { forks: { timestamp: '2026-12-01T10:00:00Z', idsAtTimestamp: ['1'] } },
        events: [],
    };
    const result = mergeFeed(null, ['owner/repo'], new Map([['owner/repo', update]]), '2026-12-01T11:00:00Z');
    assert.equal(result.changed, true);
    assert.equal(result.feed.events.length, 0);
    assert.deepEqual(result.feed.repositories['owner/repo'], update.state);
    assert.deepEqual(feed.events, []);
});

test('baseline polling seeds existing activity without publishing it as new', async () => {
    const timestamp = '2026-12-01T09:00:00Z';
    const fetchImpl = async (input) => {
        const pathname = new URL(input).pathname;
        if (pathname.endsWith('/forks')) {
            return new Response(JSON.stringify([{ id: 1, created_at: timestamp, name: 'repo', owner: { login: 'owner' } }]), { status: 200 });
        }
        if (pathname.endsWith('/events')) {
            return new Response(JSON.stringify([
                { id: 'old-push', type: 'PushEvent', created_at: timestamp },
                { id: 'old-tag', type: 'CreateEvent', created_at: timestamp, payload: { ref_type: 'tag', ref: 'v0.1' } },
            ]), { status: 200 });
        }
        if (pathname.endsWith('/commits')) {
            return new Response(JSON.stringify([{
                sha: 'old-sha',
                commit: { committer: { date: timestamp } },
            }]), { status: 200 });
        }
        if (pathname.endsWith('/releases')) {
            return new Response(JSON.stringify([{ id: 1, created_at: timestamp }]), { status: 200 });
        }
        if (pathname.endsWith('/tags')) {
            return new Response(JSON.stringify([{ name: 'v0.1', commit: { sha: 'old-sha' } }]), { status: 200 });
        }
        assert.fail(`Unexpected API request during baseline: ${input}`);
    };
    const result = await pollRepository('owner/repo', null, new Set(), {
        token: 'test-token',
        fetchImpl,
    });
    assert.equal(result.events.length, 0);
    assert.equal(result.state.initialized, true);
    assert.equal(result.state.forks.timestamp, timestamp);
    assert.deepEqual(result.state.tags, ['v0.1:old-sha']);
});

test('detects a release by publication time when its draft was created before the cursor', async () => {
    const cursorTimestamp = '2026-12-01T10:00:00Z';
    const publishedAt = '2026-12-01T10:30:00Z';
    const release = {
        id: 55,
        name: 'Published release',
        tag_name: 'v1.0',
        created_at: '2026-12-01T09:45:00Z',
        published_at: publishedAt,
        author: { login: 'developer' },
        html_url: 'https://github.com/owner/repo/releases/tag/v1.0',
    };
    const cursor = { timestamp: cursorTimestamp, idsAtTimestamp: [] };
    const previous = {
        initialized: true,
        forks: cursor,
        events: cursor,
        commits: cursor,
        releases: cursor,
        tags: [],
    };
    const fetchImpl = async (input) => {
        const pathname = new URL(input).pathname;
        if (pathname.endsWith('/releases')) return new Response(JSON.stringify([release]), { status: 200 });
        return new Response('[]', { status: 200 });
    };

    const result = await pollRepository('owner/repo', previous, new Set(), {
        token: 'test-token',
        fetchImpl,
    });

    const releaseEvent = result.events.find((event) => event.type === 'release');
    assert.ok(releaseEvent);
    assert.equal(releaseEvent.createdAt, publishedAt);
    assert.equal(releaseEvent.url, release.html_url);
    assert.equal(result.state.releases.timestamp, publishedAt);
});

test('records new forks, pushes, commits, releases, and explicitly timestamped tags', async () => {
    const emptyFetch = async () => new Response('[]', { status: 200 });
    const baseline = await pollRepository('owner/repo', null, new Set(), {
        token: 'test-token',
        fetchImpl: emptyFetch,
    });

    const timestamp = '2026-12-01T10:00:00Z';
    const commit = {
        sha: 'abc123',
        author: { login: 'developer' },
        commit: {
            message: 'Add a feature',
            committer: { date: timestamp },
            author: { name: 'Developer', date: timestamp },
        },
        html_url: 'https://github.com/owner/repo/commit/abc123',
    };
    const pushEvent = {
        id: 'push-1',
        type: 'PushEvent',
        actor: { login: 'developer' },
        created_at: timestamp,
        payload: { before: 'before', head: 'after', size: 1, ref: 'refs/heads/main', commits: [] },
    };
    const tagEvent = {
        id: 'tag-1',
        type: 'CreateEvent',
        actor: { login: 'developer' },
        created_at: timestamp,
        payload: { ref_type: 'tag', ref: 'v1.0' },
    };
    const newFetch = async (input) => {
        const url = new URL(input);
        const { pathname } = url;
        if (pathname.endsWith('/forks')) {
            return new Response(JSON.stringify([{
                id: 44,
                name: 'repo',
                created_at: timestamp,
                owner: { login: 'new-owner' },
                html_url: 'https://github.com/new-owner/repo',
            }]), { status: 200 });
        }
        if (pathname.endsWith('/events')) return new Response(JSON.stringify([pushEvent, tagEvent]), { status: 200 });
        if (pathname.includes('/compare/') || pathname.endsWith('/next-page')) {
            const secondCommit = {
                ...commit,
                sha: 'def456',
                commit: {
                    ...commit.commit,
                    message: 'Add another feature',
                },
            };
            const secondPage = url.searchParams.get('page') === '2';
            return new Response(JSON.stringify({
                commits: secondPage ? [secondCommit] : [commit],
                total_commits: 2,
            }), {
                status: 200,
                headers: secondPage ? {} : { link: '<https://api.github.com/next-page?page=2>; rel="next"' },
            });
        }
        if (pathname.endsWith('/commits')) return new Response(JSON.stringify([commit]), { status: 200 });
        if (pathname.endsWith('/releases')) {
            return new Response(JSON.stringify([{
                id: 55,
                name: 'First release',
                tag_name: 'v1.0',
                created_at: timestamp,
                published_at: timestamp,
                author: { login: 'developer' },
                html_url: 'https://github.com/owner/repo/releases/tag/v1.0',
            }]), { status: 200 });
        }
        if (pathname.endsWith('/tags')) {
            return new Response(JSON.stringify([{ name: 'v1.0', commit: { sha: 'abc123' } }]), { status: 200 });
        }
        assert.fail(`Unexpected API request: ${input}`);
    };
    const next = await pollRepository('owner/repo', baseline.state, new Set(), {
        token: 'test-token',
        fetchImpl: newFetch,
    });
    assert.deepEqual(next.events.map((event) => event.type).sort(), ['commit', 'commit', 'fork', 'push', 'release', 'tag']);
    const fork = next.events.find((event) => event.type === 'fork');
    assert.equal(fork.actor, 'new-owner');
    const commitEvent = next.events.find((event) => event.type === 'commit');
    assert.equal(commitEvent.title, 'Add a feature');
    assert.equal(commitEvent.createdAt, timestamp);
    const tag = next.events.find((event) => event.type === 'tag');
    assert.equal(tag.timestampKind, 'tag-created');
});

test('uses first-observed time for tags when GitHub has no tag-creation event', async () => {
    const emptyFetch = async () => new Response('[]', { status: 200 });
    const baseline = await pollRepository('owner/another-repo', null, new Set(), {
        token: 'test-token',
        fetchImpl: emptyFetch,
    });
    const observedAt = '2026-12-01T10:05:00Z';
    const fetchImpl = async (input) => {
        if (new URL(input).pathname.endsWith('/tags')) {
            return new Response(JSON.stringify([{ name: 'v2.0', commit: { sha: 'abc123' } }]), { status: 200 });
        }
        return new Response('[]', { status: 200 });
    };
    const next = await pollRepository('owner/another-repo', baseline.state, new Set(), {
        token: 'test-token',
        fetchImpl,
        now: observedAt,
    });
    const tag = next.events.find((event) => event.type === 'tag');
    assert.equal(tag.createdAt, observedAt);
    assert.equal(tag.timestampKind, 'first-seen');
});

test('persists the baseline feed and does not redeploy an unchanged poll', async (t) => {
    const outputDir = await fs.mkdtemp(path.join(os.tmpdir(), 'buildwatch-monitor-'));
    t.after(() => fs.rm(outputDir, { recursive: true, force: true }));
    const feedUrl = 'https://traizeryt.github.io/websiteport/activity.json';
    const buildsFile = path.join(__dirname, '..', 'builds.js');
    const trackedRepositoryCount = parseTrackedRepositories(await fs.readFile(buildsFile, 'utf8')).length;
    let savedFeed = null;
    const fetchImpl = async (input) => {
        if (input === feedUrl) {
            return savedFeed
                ? new Response(JSON.stringify(savedFeed), { status: 200 })
                : new Response('not published yet', { status: 404 });
        }
        return new Response('[]', { status: 200 });
    };

    const first = await runMonitor({
        buildsFile,
        outputDir,
        feedUrl,
        token: 'test-token',
        fetchImpl,
        runNumber: '1',
        now: '2026-12-01T10:00:00Z',
    });
    assert.equal(first.changed, true);
    assert.equal(first.feed.events.length, 0);
    assert.equal(Object.keys(first.feed.repositories).length, trackedRepositoryCount);
    savedFeed = JSON.parse(await fs.readFile(path.join(outputDir, 'activity.json'), 'utf8'));

    const second = await runMonitor({
        buildsFile,
        outputDir,
        feedUrl,
        token: 'test-token',
        fetchImpl,
        runNumber: '2',
        now: '2026-12-01T10:05:00Z',
    });
    assert.equal(second.changed, false);
    assert.equal(second.feed.updatedAt, '2026-12-01T10:00:00Z');
});

test('continues polling when GitHub blocks one repository with HTTP 451', async (t) => {
    const outputDir = await fs.mkdtemp(path.join(os.tmpdir(), 'buildwatch-monitor-'));
    t.after(() => fs.rm(outputDir, { recursive: true, force: true }));
    const feedUrl = 'https://traizeryt.github.io/websiteport/activity.json';
    const blockedRepository = 'ByBogdy/victory-bogdy';
    let savedFeed = null;
    let isBlocked = true;
    const fetchImpl = async (input) => {
        if (input === feedUrl) {
            return savedFeed
                ? new Response(JSON.stringify(savedFeed), { status: 200 })
                : new Response('not published yet', { status: 404 });
        }
        const url = new URL(input);
        if (isBlocked && url.pathname === `/repos/${blockedRepository}/forks`) {
            return new Response(JSON.stringify({ message: 'Repository access blocked' }), { status: 451 });
        }
        return new Response('[]', { status: 200 });
    };

    const first = await runMonitor({
        buildsFile: path.join(__dirname, '..', 'builds.js'),
        outputDir,
        feedUrl,
        token: 'test-token',
        fetchImpl,
        runNumber: '1',
        now: '2026-12-01T10:00:00Z',
    });
    assert.equal(first.feed.events.length, 0);
    assert.deepEqual(first.feed.repositories[blockedRepository], { unavailableStatus: 451 });
    assert.equal(Object.keys(first.feed.repositories).length, parseTrackedRepositories(await fs.readFile(path.join(__dirname, '..', 'builds.js'), 'utf8')).length);
    assert.equal(first.feed.repositories['lobomfz/VIctory-xmem'].initialized, true);
    savedFeed = first.feed;

    const second = await runMonitor({
        buildsFile: path.join(__dirname, '..', 'builds.js'),
        outputDir,
        feedUrl,
        token: 'test-token',
        fetchImpl,
        runNumber: '2',
        now: '2026-12-01T10:05:00Z',
    });
    assert.equal(second.changed, false);

    isBlocked = false;
    const third = await runMonitor({
        buildsFile: path.join(__dirname, '..', 'builds.js'),
        outputDir,
        feedUrl,
        token: 'test-token',
        fetchImpl,
        runNumber: '3',
        now: '2026-12-01T10:10:00Z',
    });
    assert.equal(third.feed.repositories[blockedRepository].unavailableStatus, undefined);
    assert.equal(third.feed.repositories[blockedRepository].initialized, true);
});

test('continues polling when a tracked repository returns HTTP 404', async (t) => {
    const outputDir = await fs.mkdtemp(path.join(os.tmpdir(), 'buildwatch-monitor-'));
    t.after(() => fs.rm(outputDir, { recursive: true, force: true }));
    const feedUrl = 'https://traizeryt.github.io/websiteport/activity.json';
    const missingRepository = 'readmet3xt-lab/foxhound';
    let savedFeed = null;
    let isMissing = false;
    const fetchImpl = async (input) => {
        if (input === feedUrl) {
            return savedFeed
                ? new Response(JSON.stringify(savedFeed), { status: 200 })
                : new Response('not published yet', { status: 404 });
        }
        const url = new URL(input);
        if (isMissing && url.pathname === `/repos/${missingRepository}/forks`) {
            return new Response(JSON.stringify({ message: 'Not Found' }), { status: 404 });
        }
        return new Response('[]', { status: 200 });
    };
    const options = {
        buildsFile: path.join(__dirname, '..', 'builds.js'),
        outputDir,
        feedUrl,
        token: 'test-token',
        fetchImpl,
    };

    const first = await runMonitor({ ...options, runNumber: '1', now: '2026-12-01T10:00:00Z' });
    assert.equal(first.feed.repositories[missingRepository].initialized, true);
    savedFeed = first.feed;

    isMissing = true;
    const second = await runMonitor({ ...options, runNumber: '2', now: '2026-12-01T10:05:00Z' });
    assert.equal(second.feed.repositories[missingRepository].initialized, true);
    assert.equal(second.feed.repositories[missingRepository].unavailableStatus, 404);
    savedFeed = second.feed;

    isMissing = false;
    const third = await runMonitor({ ...options, runNumber: '3', now: '2026-12-01T10:10:00Z' });
    assert.equal(third.feed.repositories[missingRepository].unavailableStatus, undefined);
    assert.equal(third.feed.repositories[missingRepository].initialized, true);
});

test('rewrites stored history for renamed repositories', () => {
    const feed = {
        schemaVersion: 1,
        repositories: { 'old/repo': { initialized: true }, 'other/repo': { initialized: true } },
        events: [
            { id: 'push:old/repo:1', type: 'push', repo: 'old/repo', actor: 'old', url: 'https://github.com/old/repo/tree/main', createdAt: '2026-01-01T00:00:00Z' },
            { id: 'fork:old/repo:2', type: 'fork', repo: 'old/repo', actor: 'someone', url: 'https://github.com/someone/repo', createdAt: '2026-01-01T00:00:00Z' },
            { id: 'push:other/repo:3', type: 'push', repo: 'other/repo', actor: 'old', url: 'https://github.com/old/repo', createdAt: '2026-01-01T00:00:00Z' },
        ],
    };
    const result = applyRepositoryRenames(feed, { 'old/repo': 'new/repo' });
    assert.deepEqual(Object.keys(result.repositories).sort(), ['new/repo', 'other/repo']);
    assert.deepEqual(result.events[0], { id: 'push:new/repo:1', type: 'push', repo: 'new/repo', actor: 'new', url: 'https://github.com/new/repo/tree/main', createdAt: '2026-01-01T00:00:00Z' });
    assert.equal(result.events[1].id, 'fork:new/repo:2');
    assert.equal(result.events[1].actor, 'someone');
    assert.equal(result.events[1].url, 'https://github.com/someone/repo');
    assert.deepEqual(result.events[2], feed.events[2]);
    assert.equal(feed.events[0].repo, 'old/repo');
});
