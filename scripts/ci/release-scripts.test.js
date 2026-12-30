import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { buildPackageSkills } from './build-package-skills.js';
import { generateDirectoryIndexes } from './generate-llm-txt.js';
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

function catalog(sections, collections) {
  const categories = [
    ...new Set(sections.flatMap(({ rows }) => rows.map(([, relativePath]) => relativePath.split('/')[1]))),
  ].sort();
  const descriptions =
    collections ??
    categories.map((category) => [`useai-${category}`, `Packaged guidance for ${category} tasks.`]);
  return [
    '# Fixture skills',
    '',
    'Test catalog for packaging.',
    '',
    '## Installed collection descriptions',
    '',
    '| Collection entry | Description |',
    '| --- | --- |',
    ...descriptions.map(([name, description]) => `| ${name} | ${description} |`),
    '',
    ...sections.flatMap(({ heading, rows, note }) => [
      `## ${heading}`,
      '',
      note ?? `Use these guides when the task matches ${heading}.`,
      '',
      '| Skill | Description |',
      '| --- | --- |',
      ...rows.map(([name, relativePath, description]) => `| [${name}](${relativePath}) | ${description} |`),
      '',
    ]),
  ].join('\n');
}

test('buildPackageSkills builds one category SKILL.md with its guides as references', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/design/ui/zeta-skill', 'zeta-skill');
  await writeSkill(root, 'skills/design/ui/other-skill', 'other-skill');
  await writeSkill(root, 'skills/coding/rules/alpha-skill', 'alpha-skill');
  await mkdir(path.join(root, 'skills/design/ui/zeta-skill/assets'), { recursive: true });
  await writeFile(path.join(root, 'skills/design/ui/zeta-skill/assets/note.txt'), 'asset', 'utf8');
  await writeFile(
    path.join(root, 'README.md'),
    catalog([
      {
        heading: 'Design skills',
        rows: [
          ['zeta-skill', 'skills/design/ui/zeta-skill/SKILL.md', 'Shapes the zeta layout.'],
          ['other-skill', 'skills/design/ui/other-skill/SKILL.md', 'Handles other screens.'],
        ],
      },
      {
        heading: 'Coding rules',
        rows: [['alpha-skill', 'skills/coding/rules/alpha-skill/SKILL.md', 'Checks alpha behavior.']],
      },
    ]),
    'utf8',
  );

  const result = await buildPackageSkills(root);
  assert.equal(result.count, 3);
  assert.deepEqual(result.hubs, [
    { name: 'useai-coding', count: 1 },
    { name: 'useai-design', count: 2 },
  ]);
  assert.equal(existsSync(path.join(root, 'dist/skills/zeta-skill')), false);
  assert.equal(existsSync(path.join(root, 'dist/skills/alpha-skill')), false);

  const codingEntry = await readFile(path.join(root, 'dist/skills/useai-coding/SKILL.md'), 'utf8');
  assert.match(codingEntry, /^name: useai-coding$/m);
  assert.match(
    codingEntry,
    /description: "Use when a task needs USEAI Coding guidance: Packaged guidance for coding tasks; start with this SKILL\.md index, then open only the guides the task needs\."/,
  );
  assert.match(codingEntry, /### Coding rules/);
  assert.match(codingEntry, /Use these guides when the task matches Coding rules\./);
  assert.match(codingEntry, /\[the group index\]\(indexes\/coding-rules\.md\)/);
  assert.doesNotMatch(codingEntry, /\*\*alpha-skill\*\*/);
  assert.match(codingEntry, /## Related skills\n\n[\s\S]*`useai-design`: Design guides\./);
  assert.doesNotMatch(codingEntry.match(/## Related skills[\s\S]*/)[0], /`useai-coding`/);
  assert.equal(existsSync(path.join(root, 'dist/skills/useai-coding/index.md')), false);
  const codingRules = await readFile(path.join(root, 'dist/skills/useai-coding/indexes/coding-rules.md'), 'utf8');
  assert.match(codingRules, /^# Coding rules$/m);
  assert.match(codingRules, /Return to \[useai-coding\]\(\.\.\/SKILL\.md\)/);
  assert.match(codingRules, /\[`alpha-skill`\]\(\.\.\/references\/rules\/alpha-skill\/SKILL\.md\)/);
  assert.match(codingRules, /Checks alpha behavior\./);
  assert.equal(
    await readFile(path.join(root, 'dist/skills/useai-coding/references/rules/alpha-skill/SKILL.md'), 'utf8'),
    await readFile(path.join(root, 'skills/coding/rules/alpha-skill/SKILL.md'), 'utf8'),
  );

  const designEntry = await readFile(path.join(root, 'dist/skills/useai-design/SKILL.md'), 'utf8');
  assert.match(designEntry, /description: "Use when a task needs USEAI Design guidance: Packaged guidance for design tasks;/);
  assert.match(designEntry, /\[the group index\]\(indexes\/design-skills\.md\)/);
  assert.doesNotMatch(designEntry, /\*\*zeta-skill\*\*/);
  assert.match(designEntry, /## Related skills\n\n[\s\S]*`useai-coding`: Coding guides\./);
  const designSkills = await readFile(path.join(root, 'dist/skills/useai-design/indexes/design-skills.md'), 'utf8');
  assert.match(designSkills, /\[`zeta-skill`\]\(\.\.\/references\/ui\/zeta-skill\/SKILL\.md\)/);
  assert.match(designSkills, /\[`other-skill`\]\(\.\.\/references\/ui\/other-skill\/SKILL\.md\)/);
  assert.equal(
    await readFile(path.join(root, 'dist/skills/useai-design/references/ui/zeta-skill/SKILL.md'), 'utf8'),
    await readFile(path.join(root, 'skills/design/ui/zeta-skill/SKILL.md'), 'utf8'),
  );
  assert.equal(await readFile(path.join(root, 'dist/skills/useai-design/references/ui/zeta-skill/assets/note.txt'), 'utf8'), 'asset');
});

test('buildPackageSkills groups nested guides by top-level category and keeps the 3D label', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/3d/sculta-3d-modeling', 'sculta-3d-modeling');
  await writeSkill(root, 'skills/game-dev/agent-sprite-forge/codeart2d', 'codeart2d');
  await writeSkill(root, 'skills/music/composition-studio', 'composition-studio');
  await writeFile(
    path.join(root, 'README.md'),
    catalog([
      {
        heading: '3D modeling',
        rows: [['sculta-3d-modeling', 'skills/3d/sculta-3d-modeling/SKILL.md', 'Builds parametric models.']],
      },
      {
        heading: 'Agent Sprite Forge',
        note: 'Keep these sibling guides together.',
        rows: [['codeart2d', 'skills/game-dev/agent-sprite-forge/codeart2d/SKILL.md', 'Draws code-first art.']],
      },
      {
        heading: 'Music production',
        rows: [['composition-studio', 'skills/music/composition-studio/SKILL.md', 'Composes original music.']],
      },
    ]),
    'utf8',
  );

  await generateDirectoryIndexes(root);
  const forgeIndex = await readFile(path.join(root, 'skills/game-dev/agent-sprite-forge/README.md'), 'utf8');
  assert.match(forgeIndex, /## Agent Sprite Forge\n\nKeep these sibling guides together\./);

  const result = await buildPackageSkills(root);
  assert.deepEqual(result.hubs, [
    { name: 'useai-3d', count: 1 },
    { name: 'useai-game-dev', count: 1 },
    { name: 'useai-music', count: 1 },
  ]);
  const threeD = await readFile(path.join(root, 'dist/skills/useai-3d/SKILL.md'), 'utf8');
  assert.match(threeD, /^# USEAI 3D guides$/m);
  assert.match(threeD, /description: "Use when a task needs USEAI 3D guidance: Packaged guidance for 3d tasks;/);
  assert.match(threeD, /\[references\/sculta-3d-modeling\/SKILL\.md\]\(references\/sculta-3d-modeling\/SKILL\.md\)/);
  assert.equal(existsSync(path.join(root, 'dist/skills/useai-3d/indexes')), false);
  const gameDev = await readFile(path.join(root, 'dist/skills/useai-game-dev/SKILL.md'), 'utf8');
  assert.match(gameDev, /^# USEAI Game Dev guides$/m);
  assert.match(gameDev, /### Agent Sprite Forge\n\nKeep these sibling guides together\.\n\nGuides in this group: 1\. Read \[the group index\]\(indexes\/agent-sprite-forge\.md\)\./);
  const forgeGroup = await readFile(path.join(root, 'dist/skills/useai-game-dev/indexes/agent-sprite-forge.md'), 'utf8');
  assert.match(forgeGroup, /Keep these sibling guides together\./);
  assert.match(forgeGroup, /\[`codeart2d`\]\(\.\.\/references\/agent-sprite-forge\/codeart2d\/SKILL\.md\)/);
  assert.equal(existsSync(path.join(root, 'dist/skills/useai-game-dev/references/README.md')), false);
  assert.equal(existsSync(path.join(root, 'dist/skills/useai-game-dev/references/agent-sprite-forge/README.md')), false);
  const music = await readFile(path.join(root, 'dist/skills/useai-music/SKILL.md'), 'utf8');
  assert.match(music, /^# USEAI Composition Studio guides$/m);
  assert.match(music, /\*\*composition-studio\*\*: Composes original music\./);
  assert.match(music, /\[references\/composition-studio\/SKILL\.md\]\(references\/composition-studio\/SKILL\.md\)/);
  assert.equal(existsSync(path.join(root, 'dist/skills/useai-music/indexes')), false);
  assert.match(music, /`useai-3d`: 3D guides\./);
  assert.match(music, /`useai-game-dev`: Game Dev guides\./);
});

test('buildPackageSkills rewrites shared visual-role links and appends the ownership section only where needed', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/design/ui/zeta-skill', 'zeta-skill');
  await writeSkill(root, 'skills/coding/rules/alpha-skill', 'alpha-skill');
  await writeFile(
    path.join(root, 'README.md'),
    `${catalog([
      {
        heading: 'Design skills',
        rows: [['zeta-skill', 'skills/design/ui/zeta-skill/SKILL.md', 'Shapes the zeta layout.']],
      },
      {
        heading: 'Coding rules',
        rows: [['alpha-skill', 'skills/coding/rules/alpha-skill/SKILL.md', 'Checks alpha behavior.']],
      },
    ])}\n## Visual role and token handoff\n\nChoose roles before colors.\n`,
    'utf8',
  );
  const guidePath = path.join(root, 'skills/design/ui/zeta-skill/SKILL.md');
  const guide = await readFile(guidePath, 'utf8');
  await writeFile(
    guidePath,
    `${guide}\nSee [the visual-role rules](../../../../README.md#visual-role-and-token-handoff).\n`,
    'utf8',
  );

  await buildPackageSkills(root);
  const packagedGuide = await readFile(
    path.join(root, 'dist/skills/useai-design/references/ui/zeta-skill/SKILL.md'),
    'utf8',
  );
  assert.match(packagedGuide, /\]\(\.\.\/\.\.\/\.\.\/SKILL\.md#visual-role-and-token-handoff\)/);
  assert.doesNotMatch(packagedGuide, /\.\.\/\.\.\/\.\.\/\.\.\/README\.md/);
  const designEntry = await readFile(path.join(root, 'dist/skills/useai-design/SKILL.md'), 'utf8');
  assert.match(designEntry, /\n## Visual role and token handoff\n\nChoose roles before colors\.\n$/);
  const codingEntry = await readFile(path.join(root, 'dist/skills/useai-coding/SKILL.md'), 'utf8');
  assert.doesNotMatch(codingEntry, /Visual role and token handoff/);
});

test('buildPackageSkills uses installed collection descriptions and rejects missing, unknown or oversized summaries', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/design/ui/zeta-skill', 'zeta-skill');
  const sections = [
    {
      heading: 'Design skills',
      rows: [['zeta-skill', 'skills/design/ui/zeta-skill/SKILL.md', 'Shapes the zeta layout.']],
    },
  ];

  await writeFile(
    path.join(root, 'README.md'),
    catalog(sections, [['useai-design', 'floor plans, CAD drawings, and interior design review']]),
    'utf8',
  );
  await buildPackageSkills(root);
  const designEntry = await readFile(path.join(root, 'dist/skills/useai-design/SKILL.md'), 'utf8');
  assert.match(
    designEntry,
    /description: "Use when a task needs USEAI Design guidance: floor plans, CAD drawings, and interior design review; start with this SKILL\.md index, then open only the guides the task needs\."/,
  );

  await writeFile(path.join(root, 'README.md'), catalog(sections, []), 'utf8');
  await assert.rejects(
    buildPackageSkills(root),
    /packaged collection entry "useai-design" needs a description row/,
  );

  await writeFile(
    path.join(root, 'README.md'),
    catalog(sections, [
      ['useai-design', 'Shapes zeta layouts.'],
      ['useai-ghost', 'No package owns this entry.'],
    ]),
    'utf8',
  );
  await assert.rejects(buildPackageSkills(root), /collection entry "useai-ghost" does not match any packaged category/);

  await writeFile(
    path.join(root, 'README.md'),
    catalog(sections, [['useai-design', 'x'.repeat(450)]]),
    'utf8',
  );
  await assert.rejects(buildPackageSkills(root), /Generated description for Design exceeds 500 characters/);
});

test('buildPackageSkills requires the ownership section when a guide links to it', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/design/ui/zeta-skill', 'zeta-skill');
  await writeFile(
    path.join(root, 'README.md'),
    catalog([
      {
        heading: 'Design skills',
        rows: [['zeta-skill', 'skills/design/ui/zeta-skill/SKILL.md', 'Shapes the zeta layout.']],
      },
    ]),
    'utf8',
  );
  const guidePath = path.join(root, 'skills/design/ui/zeta-skill/SKILL.md');
  const guide = await readFile(guidePath, 'utf8');
  await writeFile(
    guidePath,
    `${guide}\nSee [the visual-role rules](../../../../README.md#visual-role-and-token-handoff).\n`,
    'utf8',
  );

  await assert.rejects(buildPackageSkills(root), /missing '## Visual role and token handoff' section/);
});

test('buildPackageSkills rejects a broken link inside a packaged guide', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/coding/rules/alpha-skill', 'alpha-skill');
  await writeFile(
    path.join(root, 'README.md'),
    catalog([
      {
        heading: 'Coding rules',
        rows: [['alpha-skill', 'skills/coding/rules/alpha-skill/SKILL.md', 'Checks alpha behavior.']],
      },
    ]),
    'utf8',
  );
  const guidePath = path.join(root, 'skills/coding/rules/alpha-skill/SKILL.md');
  const guide = await readFile(guidePath, 'utf8');
  await writeFile(guidePath, `${guide}\nSee [missing](missing-doc.md).\n`, 'utf8');
  await mkdir(path.join(root, 'dist/skills/keep-me'), { recursive: true });
  await writeFile(path.join(root, 'dist/skills/keep-me/marker.txt'), 'keep', 'utf8');

  await assert.rejects(buildPackageSkills(root), /Packaged guide links did not resolve:[\s\S]*missing-doc\.md/);
  assert.equal(await readFile(path.join(root, 'dist/skills/keep-me/marker.txt'), 'utf8'), 'keep');
  assert.equal(existsSync(path.join(root, 'dist/skills/useai-coding')), false);
  assert.deepEqual(readdirSync(path.join(root, 'dist')), ['skills']);
});

test('buildPackageSkills preserves raw upstream files while checking the wrapper and indexes', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/coding/suites/demo-suite', 'demo-suite');
  const suiteDirectory = path.join(root, 'skills/coding/suites/demo-suite');
  await writeFile(path.join(suiteDirectory, 'UPSTREAM.md'), '# Upstream provenance\n', 'utf8');
  await mkdir(path.join(suiteDirectory, 'docs'), { recursive: true });
  await writeFile(
    path.join(suiteDirectory, 'docs/README.md'),
    '# Original docs\n\n\u4e2d\u6587\n\n[original missing target](missing.md)\n',
    'utf8',
  );
  await writeFile(
    path.join(root, 'README.md'),
    catalog([
      {
        heading: 'Coding suites',
        rows: [['demo-suite', 'skills/coding/suites/demo-suite/SKILL.md', 'Runs the demo suite.']],
      },
    ]),
    'utf8',
  );

  const result = await buildPackageSkills(root);
  assert.equal(result.count, 1);
  assert.equal(
    await readFile(path.join(root, 'dist/skills/useai-coding/references/suites/demo-suite/docs/README.md'), 'utf8'),
    await readFile(path.join(suiteDirectory, 'docs/README.md'), 'utf8'),
  );
});

test('buildPackageSkills rejects a local link outside the packaged payload', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/coding/rules/alpha-skill', 'alpha-skill');
  await writeFile(
    path.join(root, 'README.md'),
    catalog([
      {
        heading: 'Coding rules',
        rows: [['alpha-skill', 'skills/coding/rules/alpha-skill/SKILL.md', 'Checks alpha behavior.']],
      },
    ]),
    'utf8',
  );
  await mkdir(path.join(root, 'dist'), { recursive: true });
  await writeFile(path.join(root, 'dist/CONTRIBUTING.md'), '# Outside the payload\n', 'utf8');
  const guidePath = path.join(root, 'skills/coding/rules/alpha-skill/SKILL.md');
  const guide = await readFile(guidePath, 'utf8');
  await writeFile(guidePath, `${guide}\nSee [outside](../../../../../CONTRIBUTING.md).\n`, 'utf8');

  await assert.rejects(buildPackageSkills(root), /local link escapes packaged payload[\s\S]*CONTRIBUTING\.md/);
});

test('buildPackageSkills rejects duplicate skill names before replacing the package directory', async (t) => {
  const root = await makeDir(t);
  await writeSkill(root, 'skills/design/ui/same-name', 'same-name');
  await writeSkill(root, 'skills/coding/rules/same-name', 'same-name');
  await writeFile(
    path.join(root, 'README.md'),
    catalog([
      {
        heading: 'Design skills',
        rows: [['same-name', 'skills/design/ui/same-name/SKILL.md', 'First same-name fixture.']],
      },
      {
        heading: 'Coding rules',
        rows: [['same-name', 'skills/coding/rules/same-name/SKILL.md', 'Second same-name fixture.']],
      },
    ]),
    'utf8',
  );
  await mkdir(path.join(root, 'dist/skills/keep-me'), { recursive: true });
  await writeFile(path.join(root, 'dist/skills/keep-me/marker.txt'), 'keep', 'utf8');
  await assert.rejects(buildPackageSkills(root), /Duplicate skill name "same-name"/);
  assert.equal(await readFile(path.join(root, 'dist/skills/keep-me/marker.txt'), 'utf8'), 'keep');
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
