#!/usr/bin/env node
'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');

const API_ROOT = process.env.GITHUB_API_URL || 'https://api.github.com';
const OUTPUT_DIR = process.env.BUILDWATCH_OUTPUT_DIR || 'activity-feed';
const FEED_FILE = 'activity.json';
const PAGE_SIZE = 100;
const RETRIES = 4;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function parseTrackedRepositories(source) {
    const match = source.match(/window\.BUILDWATCH_DATA\s*=\s*([\s\S]*?)\s*;\s*$/);
    if (!match) throw new Error('Could not find generated BUILDWATCH_DATA in builds.js.');

    let data;
    try {
        data = JSON.parse(match[1]);
    } catch (error) {
        throw new Error(`Could not parse generated BUILDWATCH_DATA: ${error.message}`);
    }

    if (!data || !Array.isArray(data.projects)) {
        throw new Error('BUILDWATCH_DATA.projects must be an array.');
    }

    const repositories = new Map();
    for (const project of data.projects) {
        if (!project || !project.url || project.url === '#') continue;
        let url;
        try {
            url = new URL(project.url);
        } catch {
            throw new Error(`Invalid tracked repository URL: ${project.url}`);
        }
        const parts = url.pathname.split('/').filter(Boolean);
        // Builds hosted elsewhere (anonymous hosts, Codeberg...) have no GitHub activity to follow.
        if (url.protocol === 'https:' && url.hostname.toLowerCase() !== 'github.com') continue;
        if (url.protocol !== 'https:' || parts.length !== 2) {
            throw new Error(`Expected a GitHub repository URL, got: ${project.url}`);
        }
        const repository = `${decodeURIComponent(parts[0])}/${decodeURIComponent(parts[1].replace(/\.git$/i, ''))}`;
        repositories.set(repository.toLowerCase(), repository);
    }
    if (!repositories.size) throw new Error('No public GitHub repositories were found in builds.js.');
    return [...repositories.values()];
}

function parseNextLink(header) {
    if (!header) return null;
    const match = header.match(/<([^>]+)>;\s*rel="next"/);
    return match ? match[1] : null;
}

async function* apiObjectPages(url, property, options) {
    let next = url;
    let expectedCount = null;
    let receivedCount = 0;
    while (next) {
        const response = await requestJson(next, options);
        const body = await response.json();
        if (!body || !Array.isArray(body[property])) {
            throw new Error(`Expected ${property} in paginated response from ${next}.`);
        }
        if (Number.isFinite(body.total_commits)) expectedCount = body.total_commits;
        receivedCount += body[property].length;
        yield body[property];
        next = parseNextLink(response.headers.get('link'));
    }
    if (expectedCount !== null && receivedCount < expectedCount) {
        throw new Error(`GitHub returned only ${receivedCount} of ${expectedCount} commits for the push comparison.`);
    }
}

function isRateLimited(response, detail = '') {
    return response.status === 429
        || (response.status === 403 && (
            response.headers.get('x-ratelimit-remaining') === '0'
            || response.headers.has('retry-after')
            || /rate limit/i.test(detail)
        ));
}

function retryDelay(response, attempt) {
    const retryAfterHeader = response.headers.get('retry-after');
    const retryAfter = Number(retryAfterHeader);
    if (Number.isFinite(retryAfter) && retryAfter > 0) return retryAfter * 1000;
    const retryDate = retryAfterHeader && Date.parse(retryAfterHeader);
    if (Number.isFinite(retryDate)) return Math.max(1000, retryDate - Date.now());
    const reset = Number(response.headers.get('x-ratelimit-reset'));
    if (Number.isFinite(reset) && reset > 0 && isRateLimited(response)) {
        return Math.max(1000, reset * 1000 - Date.now());
    }
    return Math.min(1000 * (2 ** attempt), 8000);
}

async function requestJson(url, { token, fetchImpl = fetch, sleepImpl = sleep } = {}) {
    let lastError;
    for (let attempt = 0; attempt < RETRIES; attempt += 1) {
        try {
            const response = await fetchImpl(url, {
                headers: {
                    Accept: 'application/vnd.github+json',
                    Authorization: `Bearer ${token}`,
                    'X-GitHub-Api-Version': '2022-11-28',
                },
            });
            if (response.ok) return response;
            const detail = await response.text();
            const retryable = isRateLimited(response, detail) || response.status >= 500;
            lastError = new Error(`GitHub API ${response.status} for ${url}: ${detail}`);
            lastError.status = response.status;
            if (!retryable || attempt === RETRIES - 1) throw lastError;
            await sleepImpl(retryDelay(response, attempt));
        } catch (error) {
            if (error === lastError) throw error;
            lastError = error;
            if (attempt === RETRIES - 1) break;
            await sleepImpl(Math.min(1000 * (2 ** attempt), 8000));
        }
    }
    throw new Error(`GitHub API request failed after ${RETRIES} attempts for ${url}: ${lastError.message}`);
}

async function* apiPages(url, options) {
    let next = url;
    while (next) {
        const response = await requestJson(next, options);
        const items = await response.json();
        if (!Array.isArray(items)) throw new Error(`Expected a paginated array from ${next}.`);
        yield items;
        next = parseNextLink(response.headers.get('link'));
    }
}

async function fetchFeed(url, { fetchImpl = fetch, runNumber = process.env.GITHUB_RUN_NUMBER } = {}) {
    let response;
    try {
        response = await fetchImpl(url, { headers: { Accept: 'application/json' }, cache: 'no-store' });
    } catch (error) {
        throw new Error(`Could not load the previous activity feed: ${error.message}`);
    }
    if (response.status === 404 && String(runNumber) === '1') return null;
    if (!response.ok) {
        throw new Error(`Could not load the previous activity feed (${response.status}); refusing to replace stored history.`);
    }
    let feed;
    try {
        feed = await response.json();
    } catch (error) {
        throw new Error(`The previous activity feed is not valid JSON: ${error.message}`);
    }
    if (feed.schemaVersion !== 1 || !Array.isArray(feed.events)
        || feed.events.some((event) => !event || typeof event.id !== 'string' || typeof event.createdAt !== 'string')
        || !feed.repositories || typeof feed.repositories !== 'object' || Array.isArray(feed.repositories)) {
        throw new Error('The previous activity feed has an unsupported or invalid schema; refusing to replace it.');
    }
    return feed;
}

function makeApiUrl(repository, endpoint, query = {}) {
    const encoded = repository.split('/').map(encodeURIComponent).join('/');
    const url = new URL(`${API_ROOT}/repos/${encoded}/${endpoint}`);
    url.searchParams.set('per_page', PAGE_SIZE);
    for (const [key, value] of Object.entries(query)) url.searchParams.set(key, value);
    return url.toString();
}

function newestTimestamp(items, getTime) {
    return items.reduce((latest, item) => {
        const timestamp = getTime(item);
        return timestamp && (!latest || timestamp > latest) ? timestamp : latest;
    }, null);
}

function cursorFor(items, timestamp, getTime, getId) {
    return {
        timestamp,
        idsAtTimestamp: items.filter((item) => getTime(item) === timestamp).map(getId),
    };
}

function isNewerThanCursor(timestamp, id, cursor) {
    if (!cursor) return false;
    if (!cursor.timestamp) return Boolean(cursor.initialized);
    if (timestamp > cursor.timestamp) return true;
    return timestamp === cursor.timestamp && !(cursor.idsAtTimestamp || []).includes(id);
}

function makeForkEvent(repository, fork) {
    const owner = fork.owner && fork.owner.login ? fork.owner.login : 'Unknown owner';
    return {
        id: `fork:${repository}:${fork.id}`,
        type: 'fork',
        repo: repository,
        actor: owner,
        title: `${owner} forked ${fork.name || repository.split('/')[1]}`,
        createdAt: fork.created_at,
        url: fork.html_url,
    };
}

function makePushEvent(repository, event) {
    const branch = String(event.payload && event.payload.ref || '').replace(/^refs\/heads\//, '');
    const count = Number(event.payload && event.payload.size) || (event.payload && event.payload.commits || []).length;
    return {
        id: `push:${repository}:${event.id}`,
        type: 'push',
        repo: repository,
        actor: event.actor && event.actor.login || 'Unknown actor',
        title: `Pushed ${count} ${count === 1 ? 'commit' : 'commits'}${branch ? ` to ${branch}` : ''}`,
        createdAt: event.created_at,
        url: branch ? `https://github.com/${repository}/tree/${encodeURIComponent(branch)}` : `https://github.com/${repository}`,
    };
}

function makeCommitEvent(repository, commit) {
    const author = commit.author && commit.author.login
        || commit.commit && commit.commit.author && commit.commit.author.name
        || 'Unknown author';
    const message = commit.commit && commit.commit.message || commit.message || '';
    const timestamp = commit.commit && commit.commit.committer && commit.commit.committer.date
        || commit.commit && commit.commit.author && commit.commit.author.date
        || commit.created_at;
    return {
        id: `commit:${repository}:${commit.sha}`,
        type: 'commit',
        repo: repository,
        actor: author,
        title: message.split(/\r?\n/, 1)[0] || 'Commit',
        message,
        createdAt: timestamp,
        url: commit.html_url || `https://github.com/${repository}/commit/${commit.sha}`,
    };
}

function makeReleaseEvent(repository, release) {
    const title = release.name || release.tag_name || 'Release';
    return {
        id: `release:${repository}:${release.id}`,
        type: 'release',
        repo: repository,
        actor: release.author && release.author.login || 'Unknown author',
        title,
        createdAt: release.published_at || release.created_at,
        url: release.html_url,
    };
}

function makeTagEvent(repository, tag, firstSeenAt) {
    return {
        id: `tag:${repository}:${tag.name}`,
        type: 'tag',
        repo: repository,
        actor: 'Git tag',
        title: tag.name,
        createdAt: firstSeenAt,
        timestampKind: 'first-seen',
        url: `https://github.com/${repository}/tree/${encodeURIComponent(tag.name)}`,
    };
}

function makeTagCreatedEvent(repository, event) {
    const tag = event.payload.ref;
    return {
        id: `tag:${repository}:${tag}`,
        type: 'tag',
        repo: repository,
        actor: event.actor && event.actor.login || 'Unknown actor',
        title: tag,
        createdAt: event.created_at,
        timestampKind: 'tag-created',
        url: `https://github.com/${repository}/tree/${encodeURIComponent(tag)}`,
    };
}

async function commitsForPush(repository, event, options) {
    const payload = event.payload || {};
    const payloadCommits = payload.commits || [];
    const before = payload.before;
    const head = payload.head;
    if (before && head && !/^0+$/.test(before) && !/^0+$/.test(head)) {
        const url = `${API_ROOT}/repos/${repository}/compare/${encodeURIComponent(before)}...${encodeURIComponent(head)}?per_page=${PAGE_SIZE}`;
        try {
            const commits = [];
            for await (const page of apiObjectPages(url, 'commits', options)) commits.push(...page);
            const expectedCount = Number(payload.size);
            if (Number.isFinite(expectedCount) && commits.length < expectedCount) {
                throw new Error(`GitHub returned only ${commits.length} of ${expectedCount} commits for the push to ${repository}.`);
            }
            return commits;
        } catch (error) {
            if (!error.message.includes('GitHub API 404')) throw error;
        }
    }

    const expectedCount = Number(payload.size);
    if (Number.isFinite(expectedCount) && expectedCount > payloadCommits.length) {
        throw new Error(`Could not retrieve all ${expectedCount} commits for a push to ${repository}; GitHub supplied only ${payloadCommits.length}.`);
    }
    const commits = [];
    for (const payloadCommit of payloadCommits) {
        const sha = payloadCommit.sha || payloadCommit.id;
        if (!sha) continue;
        const response = await requestJson(`${API_ROOT}/repos/${repository}/commits/${encodeURIComponent(sha)}`, options);
        commits.push(await response.json());
    }
    return commits;
}

async function collectTimestampedPagesWithCursor(repository, endpoint, cursor, getTime, getId, options, query = {}, include = () => true) {
    const itemsSeen = [];
    const newlySeen = [];
    let cutoff = cursor && cursor.timestamp;
    for await (const page of apiPages(makeApiUrl(repository, endpoint, query), options)) {
        let reachedOlder = false;
        for (const item of page) {
            const timestamp = getTime(item);
            if (!timestamp) continue;
            if (include(item) && !cutoff) cutoff = timestamp;
            if (cutoff && timestamp < cutoff) {
                reachedOlder = true;
                break;
            }
            if (!include(item)) continue;
            itemsSeen.push(item);
            if (isNewerThanCursor(timestamp, String(getId(item)), cursor)) newlySeen.push(item);
        }
        if (reachedOlder) break;
    }
    const watermark = newestTimestamp(itemsSeen, getTime);
    return {
        newlySeen,
        cursor: watermark
            ? cursorFor(itemsSeen, watermark, getTime, (item) => String(getId(item)))
            : { ...cursor, initialized: true },
    };
}

async function pollRepository(repository, previous, knownEventIds, options) {
    const result = { ...previous };
    delete result.unavailableStatus;
    const newEvents = [];
    const addEvent = (event) => {
        if (!event.createdAt || !Number.isFinite(Date.parse(event.createdAt)) || !event.id || knownEventIds.has(event.id)) return;
        knownEventIds.add(event.id);
        newEvents.push(event);
    };
    const old = previous || {};

    const baselineCursor = (cursor) => ({
        timestamp: cursor && cursor.timestamp || null,
        idsAtTimestamp: cursor && cursor.idsAtTimestamp || [],
        initialized: Boolean(old.initialized),
    });
    const forkResult = await collectTimestampedPagesWithCursor(
        repository, 'forks', baselineCursor(old.forks), (item) => item.created_at, (item) => item.id, options, { sort: 'newest' },
    );
    result.forks = forkResult.cursor;
    for (const fork of forkResult.newlySeen) addEvent(makeForkEvent(repository, fork));

    const pushResult = await collectTimestampedPagesWithCursor(
        repository, 'events', baselineCursor(old.events || old.pushes), (item) => item.created_at, (item) => item.id, options, {},
        (item) => item.type === 'PushEvent' || (item.type === 'CreateEvent' && item.payload && item.payload.ref_type === 'tag'),
    );
    const createdTagNames = new Set();
    for (const event of pushResult.newlySeen) {
        if (event.type === 'CreateEvent') {
            const tagName = event.payload && event.payload.ref;
            if (tagName) {
                createdTagNames.add(tagName);
                addEvent(makeTagCreatedEvent(repository, event));
            }
            continue;
        }
        addEvent(makePushEvent(repository, event));
        const commits = await commitsForPush(repository, event, options);
        for (const commit of commits) addEvent(makeCommitEvent(repository, commit));
    }
    result.events = pushResult.cursor;

    const commitResult = await collectTimestampedPagesWithCursor(
        repository, 'commits', baselineCursor(old.commits),
        (item) => item.commit && item.commit.committer && item.commit.committer.date
            || item.commit && item.commit.author && item.commit.author.date,
        (item) => item.sha,
        options,
    );
    result.commits = commitResult.cursor;
    for (const commit of commitResult.newlySeen) addEvent(makeCommitEvent(repository, commit));

    const releaseResult = await collectTimestampedPagesWithCursor(
        repository, 'releases', baselineCursor(old.releases),
        (item) => item.published_at || item.created_at, (item) => item.id, options,
    );
    result.releases = releaseResult.cursor;
    for (const release of releaseResult.newlySeen) addEvent(makeReleaseEvent(repository, release));

    const previousTags = new Set(old.tags || []);
    const currentTags = new Set();
    for await (const page of apiPages(makeApiUrl(repository, 'tags'), options)) {
        for (const tag of page) {
            const signature = `${tag.name}:${tag.commit.sha}`;
            currentTags.add(signature);
            if (!old.tags && !old.initialized) continue;
            if (previousTags.has(signature) || createdTagNames.has(tag.name)) continue;
            addEvent(makeTagEvent(repository, tag, options.now || new Date().toISOString()));
        }
    }
    result.tags = [...currentTags].sort();
    result.initialized = true;
    return { state: result, events: newEvents };
}

// Repositories that moved on GitHub. Stored history is rewritten to the new
// name so the feed shows one repository (and its cursors carry over, so the
// move does not re-announce old activity). Keys and values are owner/repo.
const REPOSITORY_RENAMES = {
    'gamingwithhomie/larp': 'larpcity/larp',
};

function applyRepositoryRenames(feed, renames = REPOSITORY_RENAMES) {
    if (!feed) return feed;
    const entries = Object.entries(renames);
    if (!entries.length) return feed;
    const lookup = new Map(entries.map(([from, to]) => [from.toLowerCase(), { from, to }]));
    const repositories = { ...feed.repositories };
    for (const key of Object.keys(repositories)) {
        const rename = lookup.get(key.toLowerCase());
        if (!rename) continue;
        if (!repositories[rename.to]) repositories[rename.to] = repositories[key];
        delete repositories[key];
    }
    const events = feed.events.map((event) => {
        const rename = event && typeof event.repo === 'string' && lookup.get(event.repo.toLowerCase());
        if (!rename) return event;
        const [fromOwner] = rename.from.split('/');
        const [toOwner] = rename.to.split('/');
        const updated = { ...event, repo: rename.to };
        const prefix = `${event.type}:${event.repo}:`;
        if (typeof event.id === 'string' && event.id.startsWith(prefix)) {
            updated.id = `${event.type}:${rename.to}:${event.id.slice(prefix.length)}`;
        }
        if (typeof event.url === 'string') {
            updated.url = event.url.replace(new RegExp(`^https://github\\.com/${rename.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=/|$)`, 'i'), `https://github.com/${rename.to}`);
        }
        if (typeof event.actor === 'string' && event.actor.toLowerCase() === fromOwner.toLowerCase()) {
            updated.actor = toOwner;
        }
        return updated;
    });
    // A rename can make two stored copies of the same event; keep the first.
    const seen = new Set();
    const deduped = events.filter((event) => {
        if (!event || typeof event.id !== 'string') return true;
        if (seen.has(event.id)) return false;
        seen.add(event.id);
        return true;
    });
    return { ...feed, repositories, events: deduped };
}

function mergeFeed(previous, trackedRepositories, updates, now) {
    const repositories = { ...(previous && previous.repositories || {}) };
    const events = [...(previous && previous.events || [])];
    const knownEventIds = new Set(events.map((event) => event.id));
    let changed = !previous;

    for (const repository of trackedRepositories) {
        const prior = repositories[repository];
        if (!prior) changed = true;
        const update = updates.get(repository);
        if (JSON.stringify(prior || {}) !== JSON.stringify(update.state)) changed = true;
        repositories[repository] = update.state;
        for (const event of update.events) {
            if (!knownEventIds.has(event.id)) {
                knownEventIds.add(event.id);
                events.push(event);
                changed = true;
            }
        }
    }

    if (!changed) return { feed: previous, changed: false };
    events.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
    return {
        changed: true,
        feed: {
            schemaVersion: 1,
            initializedAt: previous && previous.initializedAt || now,
            updatedAt: now,
            repositories,
            events,
        },
    };
}

async function runMonitor({
    buildsFile = path.resolve(__dirname, '..', 'builds.js'),
    outputDir = OUTPUT_DIR,
    feedUrl = process.env.BUILDWATCH_FEED_URL,
    token = process.env.GITHUB_TOKEN,
    fetchImpl = fetch,
    sleepImpl = sleep,
    runNumber = process.env.GITHUB_RUN_NUMBER,
    now = new Date().toISOString(),
} = {}) {
    if (!token) throw new Error('GITHUB_TOKEN is required to poll GitHub.');
    if (!feedUrl) throw new Error('BUILDWATCH_FEED_URL is required.');

    const source = await fs.readFile(buildsFile, 'utf8');
    const trackedRepositories = parseTrackedRepositories(source);
    const fetched = await fetchFeed(feedUrl, { fetchImpl, runNumber });
    const previous = applyRepositoryRenames(fetched);
    const knownEventIds = new Set(previous && previous.events.map((event) => event.id) || []);
    const updates = new Map();
    const options = { token, fetchImpl, sleepImpl, now };

    for (const repository of trackedRepositories) {
        const previousState = previous && previous.repositories[repository];
        try {
            updates.set(repository, await pollRepository(repository, previousState, knownEventIds, options));
        } catch (error) {
            if (![404, 451].includes(error.status)) throw error;
            console.warn(`Skipping ${repository}: GitHub returned HTTP ${error.status}; preserving its previous monitoring state.`);
            updates.set(repository, {
                state: { ...(previousState || {}), unavailableStatus: error.status },
                events: [],
            });
        }
    }

    const merged = mergeFeed(previous, trackedRepositories, updates, now);
    const feed = merged.feed;
    // A rename rewrites stored history, so it must be published even when no new activity arrived.
    const changed = merged.changed || Boolean(fetched && JSON.stringify(fetched) !== JSON.stringify(previous));
    await fs.mkdir(outputDir, { recursive: true });
    await fs.writeFile(path.join(outputDir, FEED_FILE), `${JSON.stringify(feed, null, 2)}\n`, 'utf8');

    if (process.env.GITHUB_OUTPUT) {
        await fs.appendFile(process.env.GITHUB_OUTPUT, `changed=${changed}\n`, 'utf8');
    }
    console.log(`Tracked ${trackedRepositories.length} repositories; recorded ${feed.events.length} activity items; changed=${changed}.`);
    return { feed, changed };
}

if (require.main === module) {
    runMonitor().catch((error) => {
        console.error(error.stack || error.message);
        process.exitCode = 1;
    });
}

module.exports = {
    apiPages,
    apiObjectPages,
    applyRepositoryRenames,
    collectTimestampedPagesWithCursor,
    commitsForPush,
    mergeFeed,
    parseNextLink,
    parseTrackedRepositories,
    pollRepository,
    requestJson,
    runMonitor,
};
