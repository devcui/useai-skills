import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { buildPackageSkills } from './build-package-skills.js';
import {
  generateReleaseNotes,
  parseCommit,
  renderReleaseNotes,
} from './release-notes.js';
import {
  nextPatchVersion,
  nightlyRelease,
  versionFromTag,
} from './release-version.js';

async function makeDir(t) {
  const root = await mkdtemp(path.join(tmpdir(), 'useai-release-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

async function writeSkill(root, relativeDirectory, name) {
  const directory = path.join(root, relativeDirectory);
  await mkdir(directory, { recursive: true });
  await writeFile(
    path.join(directory, 'SKILL.md'),
    `---\nname: ${name}\ndescription: "Use when testing ${name}."\nmetadata:\n  author: "test-author"\n  version: "1.0.0"\n---\n\n# ${name}\n\n## Related skills\n\n- No other fixtures.\n`,
    'utf8',
  );
}

function git(cwd, args) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

async function commit(repo, message) {
  await writeFile(path.join(repo, 'file.txt'), `${message}\n`, 'utf8');
  git(repo, ['add', 'file.txt']);
  git(repo, ['commit', '-q', '-m', message]);
  return git(repo, ['rev-parse', 'HEAD']);
}

test('buildPackageSkills packages only flat leaf skill directories with their assets', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/design/ui/zeta-skill', 'zeta-skill');
  await writeSkill(root, 'skills/coding/rules/alpha-skill', 'alpha-skill');
  await mkdir(path.join(root, 'skills/design/ui/zeta-skill/assets'), { recursive: true });
  await writeFile(path.join(root, 'skills/design/ui/zeta-skill/assets/note.txt'), 'asset', 'utf8');

  const result = await buildPackageSkills(root);
  assert.equal(result.count, 2);
  assert.equal(
    await readFile(path.join(root, 'dist/skills/zeta-skill/SKILL.md'), 'utf8'),
    await readFile(path.join(root, 'skills/design/ui/zeta-skill/SKILL.md'), 'utf8'),
  );
  assert.equal(await readFile(path.join(root, 'dist/skills/zeta-skill/assets/note.txt'), 'utf8'), 'asset');
  assert.equal(
    await readFile(path.join(root, 'dist/skills/alpha-skill/SKILL.md'), 'utf8'),
    await readFile(path.join(root, 'skills/coding/rules/alpha-skill/SKILL.md'), 'utf8'),
  );
});

test('buildPackageSkills rejects duplicate skill names before replacing the package directory', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/design/ui/same-name', 'same-name');
  await writeSkill(root, 'skills/coding/rules/same-name', 'same-name');
  await assert.rejects(buildPackageSkills(root), /Duplicate skill name "same-name"/);
});

test('release versions follow stable SemVer and unique nightly pre-release forms', () => {
  assert.equal(versionFromTag('v1.2.3'), '1.2.3');
  assert.throws(() => versionFromTag('1.2.3'), /Invalid release tag/);
  assert.throws(() => versionFromTag('v01.2.3'), /Invalid release tag/);
  assert.equal(nextPatchVersion('1.2.9'), '1.2.10');
  const release = nightlyRelease({
    baseVersion: '1.2.3',
    date: '20261218',
    sha: 'abcdef0123456789abcdef0123456789abcdef01',
    runNumber: 42,
    runAttempt: 2,
  });
  assert.deepEqual(release, {
    version: '1.2.4-nightly.20261218.gabcdef0.42.2',
    tag: 'nightly-20261218-gabcdef0-42-2',
    prerelease: true,
  });
  assert.throws(
    () => nightlyRelease({ baseVersion: '1.2.3', date: '20260230', sha: 'abcdef0', runNumber: 1, runAttempt: 1 }),
    /calendar day does not exist/,
  );
});

test('parseCommit reads conventional headers, scopes and breaking markers', () => {
  const feature = parseCommit({ hash: 'a'.repeat(40), subject: 'feat(parser)!: add support', body: '' });
  assert.equal(feature.type, 'feat');
  assert.equal(feature.scope, 'parser');
  assert.equal(feature.summary, 'add support');
  assert.equal(feature.breaking, true);

  const fix = parseCommit({ hash: 'b'.repeat(40), subject: 'fix: escape input', body: 'BREAKING CHANGE: old input is rejected' });
  assert.equal(fix.type, 'fix');
  assert.equal(fix.breaking, true);

  const initial = parseCommit({ hash: 'c'.repeat(40), subject: 'Initial import', body: '' });
  assert.equal(initial.type, null);
  assert.equal(initial.summary, 'Initial import');
});

test('renderReleaseNotes groups changes, surfaces breaking changes and links the comparison', () => {
  const commits = [
    parseCommit({ hash: '1'.repeat(40), subject: 'feat(api)!: add endpoint', body: '' }),
    parseCommit({ hash: '2'.repeat(40), subject: 'fix: repair timeout', body: '' }),
    parseCommit({ hash: '3'.repeat(40), subject: 'docs: explain examples', body: '' }),
    parseCommit({ hash: '4'.repeat(40), subject: 'Initial import', body: '' }),
  ];
  const notes = renderReleaseNotes({
    version: '1.1.0',
    date: '2026-12-18',
    channel: 'stable',
    tag: 'v1.1.0',
    commits,
    previousTag: 'v1.0.0',
    repositoryUrl: 'https://github.com/acme/demo',
  });
  assert.match(notes, /^## \[1\.1\.0\] - 2026-12-18/);
  assert.match(notes, /### Breaking Changes\n\n- \*\*api:\*\* add endpoint/);
  assert.ok(notes.indexOf('### Breaking Changes') < notes.indexOf('### Features'));
  assert.ok(notes.indexOf('### Features') < notes.indexOf('### Bug Fixes'));
  assert.ok(notes.indexOf('### Bug Fixes') < notes.indexOf('### Documentation'));
  assert.match(notes, /- repair timeout \(\[2222222\]\(https:\/\/github\.com\/acme\/demo\/commit\/2222/);
  assert.match(notes, /### Other Changes\n\n- Initial import \(\[4444444\]/);
  assert.match(notes, /\*\*Full Changelog\*\*: \[v1\.0\.0\.\.\.v1\.1\.0\]\(https:\/\/github\.com\/acme\/demo\/compare\/v1\.0\.0\.\.\.v1\.1\.0\)/);
});

test('nightly notes include the commit and explain when there are no new commits', () => {
  const sha = 'abcdef0123456789abcdef0123456789abcdef01';
  const notes = renderReleaseNotes({
    version: '1.1.0-nightly.20261218.gabcdef0.7.1',
    date: '2026-12-18',
    channel: 'nightly',
    tag: 'nightly-20261218-gabcdef0-7-1',
    targetSha: sha,
    commits: [],
    previousTag: 'nightly-20261217-gabcdef0-6-1',
    repositoryUrl: 'https://github.com/acme/demo',
  });
  assert.match(notes, /Nightly build from commit \[abcdef0\]\(https:\/\/github\.com\/acme\/demo\/commit\/abcdef0/);
  assert.match(notes, /No commits since the previous nightly\./);
  assert.match(notes, /\*\*Full Changelog\*\*: .*nightly-20261217-gabcdef0-6-1\.\.\.nightly-20261218-gabcdef0-7-1/);
});

test('generateReleaseNotes compares stable tags to the previous stable tag and nightly builds to the previous nightly or stable tag', async (t) => {
  const repo = await makeDir(t);
  git(repo, ['init', '-q']);
  git(repo, ['config', 'user.name', 'Test Author']);
  git(repo, ['config', 'user.email', 'test@example.com']);
  await commit(repo, 'Initial import');
  git(repo, ['tag', 'v1.0.0']);
  await commit(repo, 'feat(api): add endpoint');
  git(repo, ['tag', 'v1.1.0']);
  await commit(repo, 'fix: repair timeout');
  git(repo, ['tag', 'nightly-20261217-g1111111-1-1']);
  const sha = await commit(repo, 'perf: cache lookups');
  const shortSha = sha.slice(0, 7);
  const tag = 'nightly-20261218-g' + shortSha + '-2-1';

  const stable = generateReleaseNotes({
    root: repo,
    cwd: repo,
    channel: 'stable',
    version: '1.1.0',
    tag: 'v1.1.0',
    to: 'v1.1.0',
    date: '2026-12-18',
    repositoryUrl: 'https://github.com/acme/demo',
  });
  assert.equal(stable.previousTag, 'v1.0.0');
  assert.equal(stable.commitCount, 1);
  assert.match(stable.markdown, /add endpoint/);
  assert.doesNotMatch(stable.markdown, /repair timeout|Initial import/);

  const nightly = generateReleaseNotes({
    root: repo,
    cwd: repo,
    channel: 'nightly',
    version: `1.1.1-nightly.20261218.g${shortSha}.2.1`,
    tag,
    date: '2026-12-18',
    repositoryUrl: 'https://github.com/acme/demo',
  });
  assert.equal(nightly.previousTag, 'nightly-20261217-g1111111-1-1');
  assert.equal(nightly.commitCount, 1);
  assert.match(nightly.markdown, /cache lookups/);
  assert.match(nightly.markdown, new RegExp(`commit/${sha}`));

  git(repo, ['tag', '-d', 'nightly-20261217-g1111111-1-1']);
  const firstNightly = generateReleaseNotes({
    root: repo,
    cwd: repo,
    channel: 'nightly',
    version: `1.1.1-nightly.20261218.g${shortSha}.2.1`,
    tag,
    date: '2026-12-18',
    repositoryUrl: 'https://github.com/acme/demo',
  });
  assert.equal(firstNightly.previousTag, 'v1.1.0');
  assert.equal(firstNightly.commitCount, 2);
  assert.match(firstNightly.markdown, /repair timeout/);
  assert.match(firstNightly.markdown, /cache lookups/);
});
