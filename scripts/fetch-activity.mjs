#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_PATH = resolve(__dirname, '..', 'public', 'activity.json');

const USER = process.env.GITHUB_USER ?? 'ferreret';
const EXCLUDED_REPOS = new Set([`${USER}/portfolio`, `${USER}/${USER}`]);
const MAX_ITEMS = 6;

// Commits whose message mentions any of these terms are left out of the ticker.
// The list comes from a repository secret, not from this file: the repo is
// public, and the terms are exactly what must not be published.
const HIDDEN_TERMS = (process.env.ACTIVITY_HIDDEN_TERMS ?? '')
  .split(/[\n,]/)
  .map((term) => term.trim().toLowerCase())
  .filter(Boolean);

// Commits left out one by one, by hash: for a message that is already public and
// that no hidden term covers.
const HIDDEN_COMMITS = new Set(['8c8a546dfd973b784a858017b53b228a11bea940']);

function isHidden(hash, message) {
  const text = message.toLowerCase();
  return HIDDEN_COMMITS.has(hash) || HIDDEN_TERMS.some((term) => text.includes(term));
}

const headers = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function ghJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status} ${res.statusText} for ${url}`);
  return res.json();
}

function dayKey(iso) {
  return iso.slice(0, 10);
}

function buildGroups(events) {
  const groups = new Map();

  for (const ev of events) {
    if (ev.type !== 'PushEvent') continue;
    if (EXCLUDED_REPOS.has(ev.repo.name)) continue;
    const head = ev.payload?.head;
    if (!head) continue;

    const key = `${ev.repo.name}::${dayKey(ev.created_at)}`;

    if (!groups.has(key)) {
      groups.set(key, {
        repo: ev.repo.name,
        repoShort: ev.repo.name.split('/')[1],
        day: dayKey(ev.created_at),
        latestAt: ev.created_at,
        latestHead: head,
        heads: new Set([head]),
      });
      continue;
    }

    const group = groups.get(key);
    group.heads.add(head);
    if (ev.created_at > group.latestAt) {
      group.latestAt = ev.created_at;
      group.latestHead = head;
    }
  }

  return Array.from(groups.values())
    .sort((a, b) => b.latestAt.localeCompare(a.latestAt))
    .slice(0, MAX_ITEMS);
}

async function enrich(group) {
  const commit = await ghJson(`https://api.github.com/repos/${group.repo}/commits/${group.latestHead}`);
  const message = (commit.commit?.message ?? '').split('\n')[0];
  return {
    repo: group.repo,
    repoShort: group.repoShort,
    repoUrl: `https://github.com/${group.repo}`,
    latestMessage: message,
    latestCommitUrl: `https://github.com/${group.repo}/commit/${group.latestHead}`,
    pushCount: group.heads.size,
    latestAt: group.latestAt,
  };
}

// Top languages across non-fork repos, precomputed here so the visitor's
// browser never calls api.github.com (unauthenticated: 60 req/h per IP).
async function fetchLanguages() {
  const repos = await ghJson(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`);
  const langMap = {};
  for (const r of repos) {
    if (r.fork || !r.language) continue;
    langMap[r.language] = (langMap[r.language] || 0) + 1;
  }
  const total = Object.values(langMap).reduce((a, b) => a + b, 0);
  if (total === 0) return [];
  return Object.entries(langMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, count, pct: Math.round((count / total) * 100) }));
}

// Contribution calendar for the last year, as one string per week (Sunday
// first): a digit 0-4 per day (GitHub's quartile level), '-' for days outside
// the range. The site draws its own heatmap from it. GraphQL needs a token.
const LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

async function fetchContributions() {
  if (!process.env.GITHUB_TOKEN) throw new Error('no GITHUB_TOKEN');
  const query = `query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar { weeks { contributionDays { date weekday contributionLevel } } }
      }
    }
  }`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { login: USER } }),
  });
  if (!res.ok) throw new Error(`GitHub GraphQL ${res.status} ${res.statusText}`);
  const body = await res.json();
  if (body.errors?.length) throw new Error(`GitHub GraphQL: ${body.errors[0].message}`);

  const weeks = body.data.user.contributionsCollection.contributionCalendar.weeks;
  if (!weeks.length) throw new Error('empty contribution calendar');
  // `from` is the Sunday of the first week, even when that week starts mid-range.
  const first = weeks[0].contributionDays[0];
  const from = new Date(`${first.date}T00:00:00Z`);
  from.setUTCDate(from.getUTCDate() - first.weekday);
  return {
    from: from.toISOString().slice(0, 10),
    weeks: weeks.map((week) => {
      const days = Array(7).fill('-');
      for (const day of week.contributionDays) days[day.weekday] = LEVELS[day.contributionLevel] ?? 0;
      return days.join('');
    }),
  };
}

// A failed refresh must not blank a section of the site: fall back to what is published.
function previousPayload() {
  try {
    return JSON.parse(readFileSync(OUT_PATH, 'utf8'));
  } catch {
    return {};
  }
}

async function main() {
  const events = await ghJson(`https://api.github.com/users/${USER}/events/public?per_page=100`);
  const groups = buildGroups(events);
  const items = [];
  for (const group of groups) {
    try {
      const item = await enrich(group);
      // The log is public too: say which commit was left out, never why.
      if (isHidden(group.latestHead, item.latestMessage)) {
        console.log(`Leaving out ${group.repo}@${group.latestHead.slice(0, 7)}: hidden`);
        continue;
      }
      items.push(item);
    } catch (err) {
      console.warn(`Skipping ${group.repo}@${group.latestHead}: ${err.message}`);
    }
  }

  let languages = [];
  try {
    languages = await fetchLanguages();
  } catch (err) {
    console.warn(`Language stats failed (ticker still written): ${err.message}`);
  }

  const { generatedAt: _previousGeneratedAt, ...previousData } = previousPayload();

  let contributions = previousData.contributions;
  try {
    contributions = await fetchContributions();
  } catch (err) {
    console.warn(`Contribution calendar failed (keeping the previous one): ${err.message}`);
  }

  const data = {
    user: USER,
    items,
    languages,
    ...(contributions ? { contributions } : {}),
  };

  // The workflow commits, and production redeploys, whenever this file differs
  // from the published one. A new `generatedAt` on its own is not a change.
  if (JSON.stringify(data) === JSON.stringify(previousData)) {
    console.log('Nothing new since the last refresh: activity.json left as it is.');
    return;
  }

  const payload = { generatedAt: new Date().toISOString(), ...data };
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + '\n');
  console.log(`Wrote ${items.length} items to ${OUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
