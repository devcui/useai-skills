import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './generate-llm-txt.js';
import { STABLE_TAG_PATTERN, versionFromTag } from './release-version.js';

const NIGHTLY_TAG_PATTERN = /^nightly-(\d{8})-g([0-9a-f]+)-(\d+)-(\d+)$/;
const NIGHTLY_VERSION_PATTERN = /^\d+\.\d+\.\d+-nightly\.\d{8}\.g[0-9a-f]+\.\d+\.\d+$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const GROUPS = [
  { types: ['feat'], title: 'Features' },
  { types: ['fix'], title: 'Bug Fixes' },
  { types: ['perf'], title: 'Performance Improvements' },
  { types: ['revert'], title: 'Reverts' },
  { types: ['docs'], title: 'Documentation' },
  { types: ['refactor'], title: 'Refactoring' },
  { types: ['test'], title: 'Tests' },
  { types: ['build'], title: 'Build System' },
  { types: ['ci'], title: 'Continuous Integration' },
  { types: ['chore'], title: 'Chores' },
  { types: ['style'], title: 'Styles' },
];

function runGit(args, cwd) {
  try {
    return execFileSync('git', args, {
      cwd,
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    const stderr = error.stderr ? String(error.stderr).trim() : '';
    throw new Error(`git ${args.join(' ')} failed${stderr ? `: ${stderr}` : ''}`);
  }
}

export function normalizeRepositoryUrl(value) {
  if (!value) {
    return null;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  let url = trimmed;
  if (url.startsWith('github:')) {
    url = `https://github.com/${url.slice('github:'.length)}`;
  } else if (/^[\w.-]+\/[\w.-]+$/.test(url)) {
    url = `https://github.com/${url}`;
  }
  url = url
    .replace(/^git\+/, '')
    .replace(/^git@github\.com:/, 'https://github.com/')
    .replace(/^git:\/\/github\.com\//, 'https://github.com/')
    .replace(/\.git$/, '')
    .replace(/\/$/, '');
  return url;
}

function repositoryUrlFromPackage(root) {
  try {
    const packageJson = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
    return normalizeRepositoryUrl(packageJson.repository?.url);
  } catch {
    return null;
  }
}

function stableTagSort(left, right) {
  const leftVersion = versionFromTag(left).split('.').map(Number);
  const rightVersion = versionFromTag(right).split('.').map(Number);
  for (let index = 0; index < 3; index += 1) {
    if (leftVersion[index] !== rightVersion[index]) {
      return rightVersion[index] - leftVersion[index];
    }
  }
  return 0;
}

function nightlyTagParts(tag) {
  const match = NIGHTLY_TAG_PATTERN.exec(tag);
  return match ? [Number(match[1]), Number(match[3]), Number(match[4])] : null;
}

function nightlyTagSort(left, right) {
  const leftParts = nightlyTagParts(left);
  const rightParts = nightlyTagParts(right);
  for (let index = 0; index < 3; index += 1) {
    if (leftParts[index] !== rightParts[index]) {
      return rightParts[index] - leftParts[index];
    }
  }
  return 0;
}

export function listTags(to, cwd) {
  return runGit(['tag', '--merged', to, '--list'], cwd)
    .split(/\r?\n/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function resolvePreviousTag({ channel, currentTag, to, cwd }) {
  const tags = listTags(to, cwd);
  const stableTags = tags
    .filter((tag) => STABLE_TAG_PATTERN.test(tag) && tag !== currentTag)
    .sort(stableTagSort);

  if (channel === 'stable') {
    return stableTags[0] ?? null;
  }
  if (channel !== 'nightly') {
    throw new Error(`Unknown release channel "${channel}".`);
  }

  const nightlyTags = tags
    .filter((tag) => NIGHTLY_TAG_PATTERN.test(tag) && tag !== currentTag)
    .sort(nightlyTagSort);
  return nightlyTags[0] ?? stableTags[0] ?? null;
}

export function readCommits({ from, to, cwd }) {
  const range = from ? `${from}..${to}` : to;
  const output = runGit(
    ['log', '--no-merges', '--reverse', '--format=%H%x1f%s%x1f%b%x1e', range],
    cwd,
  );
  return output
    .split('\x1e')
    .map((record) => record.replace(/^[\r\n]+/, ''))
    .filter(Boolean)
    .map((record) => {
      const [hash, subject, ...bodyParts] = record.split('\x1f');
      return { hash: hash.trim(), subject, body: bodyParts.join('\x1f').trim() };
    });
}

export function parseCommit(commit) {
  const subject = commit.subject ?? '';
  const body = commit.body ?? '';
  const header = /^([A-Za-z][A-Za-z0-9-]*)(?:\(([^()\r\n]+)\))?(!)?:\s+(.+)$/.exec(subject);
  const breakingInBody = /^BREAKING[ -]CHANGE:\s*(.+)$/m.test(body);
  if (!header) {
    return {
      ...commit,
      type: null,
      scope: null,
      summary: subject,
      breaking: breakingInBody,
    };
  }
  return {
    ...commit,
    type: header[1].toLowerCase(),
    scope: header[2] ?? null,
    summary: header[4],
    breaking: Boolean(header[3]) || breakingInBody,
  };
}

function commitReference(commit, repositoryUrl) {
  const shortHash = commit.hash.slice(0, 7);
  return repositoryUrl
    ? `[${shortHash}](${repositoryUrl}/commit/${commit.hash})`
    : `\`${shortHash}\``;
}

function commitLine(commit, repositoryUrl) {
  const scope = commit.scope ? `**${commit.scope}:** ` : '';
  return `- ${scope}${commit.summary} (${commitReference(commit, repositoryUrl)})`;
}

export function renderReleaseNotes({
  version,
  date,
  channel = 'stable',
  tag,
  targetSha,
  commits,
  previousTag,
  repositoryUrl,
}) {
  if (!DATE_PATTERN.test(date)) {
    throw new Error(`Invalid release date "${date}": expected YYYY-MM-DD.`);
  }
  if (channel === 'stable' && !/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`Invalid stable version "${version}".`);
  }
  if (channel === 'nightly' && !NIGHTLY_VERSION_PATTERN.test(version)) {
    throw new Error(`Invalid nightly version "${version}".`);
  }
  if (channel !== 'stable' && channel !== 'nightly') {
    throw new Error(`Unknown release channel "${channel}".`);
  }

  const lines = [`## [${version}] - ${date}`, ''];
  if (channel === 'nightly') {
    if (targetSha) {
      lines.push(`Nightly build from commit ${commitReference({ hash: targetSha }, repositoryUrl)}.`, '');
    } else {
      lines.push('Nightly build.', '');
    }
  }

  const breaking = commits.filter((commit) => commit.breaking);
  if (breaking.length > 0) {
    lines.push('### Breaking Changes', '');
    for (const commit of breaking) {
      lines.push(commitLine(commit, repositoryUrl));
    }
    lines.push('');
  }

  const knownTypes = new Set(GROUPS.flatMap((group) => group.types));
  for (const group of GROUPS) {
    const grouped = commits.filter((commit) => group.types.includes(commit.type));
    if (grouped.length === 0) {
      continue;
    }
    lines.push(`### ${group.title}`, '');
    for (const commit of grouped) {
      lines.push(commitLine(commit, repositoryUrl));
    }
    lines.push('');
  }

  const other = commits.filter((commit) => !commit.type || !knownTypes.has(commit.type));
  if (other.length > 0) {
    lines.push('### Other Changes', '');
    for (const commit of other) {
      lines.push(commitLine(commit, repositoryUrl));
    }
    lines.push('');
  }

  if (commits.length === 0) {
    lines.push(
      channel === 'nightly' ? 'No commits since the previous nightly.' : 'No commits in this release.',
      '',
    );
  }

  if (previousTag) {
    const range = `${previousTag}...${tag}`;
    const reference = repositoryUrl
      ? `[${range}](${repositoryUrl}/compare/${range})`
      : `\`${range}\``;
    lines.push(`**Full Changelog**: ${reference}`, '');
  }

  return `${lines.join('\n').trimEnd()}\n`;
}

export function todayUtcDate(now = new Date()) {
  return now.toISOString().slice(0, 10);
}

export function generateReleaseNotes({
  root = ROOT,
  cwd = root,
  channel = 'stable',
  version,
  tag,
  to = 'HEAD',
  date = todayUtcDate(),
  repositoryUrl,
}) {
  if (channel !== 'stable' && channel !== 'nightly') {
    throw new Error(`Unknown release channel "${channel}".`);
  }
  if (!version || !tag) {
    throw new Error('Both --version and --tag are required.');
  }
  const repoUrl = repositoryUrl === undefined
    ? (process.env.GITHUB_REPOSITORY ? normalizeRepositoryUrl(process.env.GITHUB_REPOSITORY) : repositoryUrlFromPackage(root))
    : normalizeRepositoryUrl(repositoryUrl);
  const previousTag = resolvePreviousTag({ channel, currentTag: tag, to, cwd });
  const rawCommits = readCommits({ from: previousTag, to, cwd });
  const commits = rawCommits.map(parseCommit);
  const targetSha = runGit(['rev-parse', `${to}^{commit}`], cwd).trim();
  const markdown = renderReleaseNotes({
    version,
    date,
    channel,
    tag,
    targetSha,
    commits,
    previousTag,
    repositoryUrl: repoUrl,
  });
  return { markdown, previousTag, commitCount: commits.length };
}

function parseOptions(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (!argument.startsWith('--')) {
      throw new Error(`Unexpected argument "${argument}".`);
    }
    const equals = argument.indexOf('=');
    const key = equals === -1 ? argument.slice(2) : argument.slice(2, equals);
    const value = equals === -1 ? argv[++index] : argument.slice(equals + 1);
    if (value === undefined || value.startsWith('--')) {
      throw new Error(`Missing value for --${key}.`);
    }
    options[key] = value;
  }
  return options;
}

function main(argv) {
  const options = parseOptions(argv);
  for (const required of ['channel', 'version', 'tag']) {
    if (!options[required]) {
      throw new Error(`Missing --${required}.`);
    }
  }
  const result = generateReleaseNotes({
    channel: options.channel,
    version: options.version,
    tag: options.tag,
    to: options.to ?? 'HEAD',
    date: options.date ?? todayUtcDate(),
  });
  if (options.output) {
    mkdirSync(path.dirname(path.resolve(options.output)), { recursive: true });
    writeFileSync(options.output, result.markdown);
    console.log(
      `Generated release notes for ${options.version} (${result.commitCount} commits, previous tag: ${result.previousTag ?? 'none'}) at ${options.output}.`,
    );
  } else {
    process.stdout.write(result.markdown);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
