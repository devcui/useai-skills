import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  README_FILE,
  SkillFormatError,
  generateIndex,
  parseName,
  parseReadmeCatalog,
  parseScalar,
  parseSkillText,
} from './generate-llm-txt.js';
import { extractMarkdownDestinations, validateRepository } from './validate-skills.js';

async function makeRoot(t) {
  const root = await mkdtemp(path.join(tmpdir(), 'useai-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

async function writeSkill(root, relativeDirectory, name, rawDescription) {
  const directory = path.join(root, relativeDirectory);
  await mkdir(directory, { recursive: true });
  await writeFile(
    path.join(directory, 'SKILL.md'),
    `---\nname: ${name}\ndescription: ${rawDescription}\nmetadata:\n  author: "test-author"\n  version: "1.0.0"\n---\n\n# Example\n\n## Related skills\n\n- No other fixtures.\n`,
    'utf8',
  );
}

const README = [
  '# Test Skills',
  '',
  'A small library for script tests.',
  '',
  '## First group',
  '',
  '| Skill | What it covers |',
  '|---|---|',
  '| [`zeta-skill`](skills/design/ui/zeta-skill/SKILL.md) | Zeta table summary. |',
  '| [`alpha-skill`](skills/design/ui/alpha-skill/SKILL.md) | Alpha table summary. |',
  '',
  '## Second group',
  '',
  '| Skill | What it covers |',
  '|---|---|',
  '| [`gamma-skill`](skills/coding/gamma-skill/SKILL.md) | Gamma table summary. |',
  '',
  '## Use the library',
  '',
  '| Task | Start with |',
  '|---|---|',
  '| Examples | `zeta-skill` |',
  '',
].join('\n');

async function writeLibrary(root) {
  await writeFile(path.join(root, 'README.md'), README, 'utf8');
  await writeSkill(root, 'skills/design/ui/zeta-skill', 'zeta-skill', '"Use when checking zeta."');
  await writeSkill(root, 'skills/design/ui/alpha-skill', 'alpha-skill', '"Use when checking alpha."');
  await writeSkill(root, 'skills/coding/gamma-skill', 'gamma-skill', '"Use when checking gamma."');
}

async function makeValidatedLibrary(root) {
  await writeLibrary(root);
  await writeFile(path.join(root, 'AGENTS.md'), '# Agent notes\n\nFollow the repository rules.\n', 'utf8');
  await writeFile(path.join(root, 'CONTRIBUTING.md'), '# Contributing\n\nRun the checks.\n', 'utf8');
  await writeFile(path.join(root, 'LICENSE'), 'Apache License 2.0\n', 'utf8');
  await generateIndex(root);
}

test('double-quoted JSON scalars are parsed', () => {
  assert.equal(parseScalar('"Use when reviewing UI."', 'x', 'description'), 'Use when reviewing UI.');
  assert.equal(parseScalar('"Use \\"quoted\\" guidance."', 'x', 'description'), 'Use "quoted" guidance.');
});

test('plain single-quoted and ambiguous scalars are rejected', () => {
  for (const raw of [
    'Use when reviewing UI.',
    "'Use when reviewing UI.'",
    'Use when reviewing interfaces: covers dialogs and forms.',
    'Use when reviewing interfaces. # editor note',
    'null',
    'true',
    '[Use when reviewing UI.]',
    '{key: value}',
    "'Good' junk'",
    '| block',
  ]) {
    assert.throws(() => parseScalar(raw, 'x', 'description'), SkillFormatError, raw);
  }
});

test('plain names are kebab-case and not YAML keywords', () => {
  assert.equal(parseName('example-skill', 'x'), 'example-skill');
  for (const invalid of ['Example', 'example_skill', '-example', 'example-', '2024-01-01', 'null', 'true', 'false']) {
    assert.throws(() => parseName(invalid, 'x'), SkillFormatError, invalid);
  }
});

test('escaped line separators controls and surrogates are rejected', () => {
  for (const escaped of ['\\n', '\\u2028', '\\u0085', '\\u0000', '\\ud800']) {
    assert.throws(() => parseScalar(`"Safe prefix ${escaped} suffix"`, 'x', 'description'), SkillFormatError, escaped);
  }
});

test('skill metadata is a two-space-indented string map with required author and version', () => {
  const skill = parseSkillText(
    '---\nname: example-skill\ndescription: "Use when testing metadata."\nmetadata:\n  author: "Example Author"\n  version: "1.2.3"\n  team: "Platform"\n---\n\n# Example\n',
    'skills/example-skill/SKILL.md',
  );
  assert.deepEqual(skill, {
    name: 'example-skill',
    description: 'Use when testing metadata.',
    metadata: { author: 'Example Author', version: '1.2.3', team: 'Platform' },
    relativePath: 'skills/example-skill/SKILL.md',
  });

  const valid = '---\nname: example-skill\ndescription: "Use when testing metadata."\nmetadata:\n  author: "Example Author"\n  version: "1.2.3"\n---\n\n# Example\n';
  assert.throws(
    () => parseSkillText(valid.replace('metadata:\n  author: "Example Author"\n  version: "1.2.3"\n', ''), 'x'),
    /frontmatter must contain name, description, and metadata in that order/,
  );
  for (const field of ['author', 'version']) {
    assert.throws(
      () => parseSkillText(valid.replace(`  ${field}: `, '  ignored: '), 'x'),
      new RegExp(`frontmatter metadata is missing required field '${field}'`),
    );
  }
  for (const [broken, pattern] of [
    [valid.replace('metadata:\n', 'metadata: Example\n'), /must be a two-space-indented block mapping/],
    [valid.replace('  author: "Example Author"\n', '  author: Example Author\n'), /must be a double-quoted JSON string/],
    [valid.replace('  author: "Example Author"\n', '    author: "Example Author"\n'), /invalid metadata line/],
    [valid.replace('  author: "Example Author"\n', '  author: "Example Author"\n  author: "Other"\n'), /duplicate metadata field 'author'/],
    [valid.replace('  author: "Example Author"\n', ''), /missing required field 'author'/],
    [valid.replace('  author: "Example Author"\n', '  author: "Example Author"\n  version: "2.0.0"\n'), /duplicate metadata field 'version'/],
  ]) {
    assert.throws(() => parseSkillText(broken, 'x'), pattern);
  }
});

test('the skill template stays parseable and validation rejects missing metadata', async (t) => {
  const template = parseSkillText(
    await readFile(new URL('../../templates/SKILL.md', import.meta.url), 'utf8'),
    'templates/SKILL.md',
  );
  assert.deepEqual(template.metadata, { author: 'your-github-handle', version: '1.0.0' });

  const root = await makeRoot(t);
  await makeValidatedLibrary(root);
  const skillPath = path.join(root, 'skills/design/ui/zeta-skill/SKILL.md');
  const text = await readFile(skillPath, 'utf8');
  await writeFile(skillPath, text.replace('metadata:\n  author: "test-author"\n  version: "1.0.0"\n', ''), 'utf8');
  const result = await validateRepository(root);
  assert.ok(result.errors.includes('skills/design/ui/zeta-skill/SKILL.md: frontmatter must contain name, description, and metadata in that order'));
});

test('README headings tables and link labels provide the generated index', async (t) => {
  const root = await makeRoot(t);
  await writeLibrary(root);
  const result = await generateIndex(root);
  assert.deepEqual(result, { changed: true, skillCount: 3, index: 'llm.txt' });
  const generated = await readFile(path.join(root, 'llm.txt'), 'utf8');
  assert.equal(
    generated,
    [
      '# Test Skills',
      '',
      '> A small library for script tests.',
      '',
      '## First group',
      '',
      '- [zeta-skill](skills/design/ui/zeta-skill/SKILL.md): Zeta table summary.',
      '- [alpha-skill](skills/design/ui/alpha-skill/SKILL.md): Alpha table summary.',
      '',
      '## Second group',
      '',
      '- [gamma-skill](skills/coding/gamma-skill/SKILL.md): Gamma table summary.',
      '',
    ].join('\n'),
  );
  assert.equal((await generateIndex(root)).changed, false);
});

test('README table groups ignore non-skill tables and preserve heading titles', () => {
  const catalog = parseReadmeCatalog(README);
  assert.equal(catalog.title, 'Test Skills');
  assert.equal(catalog.description, 'A small library for script tests.');
  assert.deepEqual(catalog.groups.map((group) => group.heading), ['First group', 'Second group']);
  assert.deepEqual(catalog.groups[0].entries.map((entry) => entry.name), ['zeta-skill', 'alpha-skill']);
});

test('only top-level README content contributes, and skill tables need a level-two or level-three heading', () => {
  const quoted = [
    '# Real Title',
    '',
    '> Quoted advisory paragraph.',
    '',
    'Real introduction.',
    '',
    '> # Quoted Title',
    '>',
    '> Quoted paragraph.',
    '>',
    '> ## Quoted Group',
    '>',
    '> | Skill | Covers |',
    '> |---|---|',
    '> | [`ghost-skill`](skills/ghost/SKILL.md) | Ghost summary. |',
    '',
    '## Real Group',
    '',
    '| Skill | Covers |',
    '|---|---|',
    '| [`zeta-skill`](skills/design/ui/zeta-skill/SKILL.md) | Zeta summary. |',
    '',
  ].join('\n');
  const catalog = parseReadmeCatalog(quoted, README_FILE);
  assert.equal(catalog.title, 'Real Title');
  assert.equal(catalog.description, 'Real introduction.');
  assert.deepEqual(catalog.groups, [
    {
      heading: 'Real Group',
      entries: [
        { name: 'zeta-skill', description: 'Zeta summary.', relativePath: 'skills/design/ui/zeta-skill/SKILL.md' },
      ],
    },
  ]);

  const quotedOnly = quoted.split('\n').map((line) => `> ${line}`).join('\n');
  assert.throws(() => parseReadmeCatalog(quotedOnly, README_FILE), /missing level-one title/);
  for (const readme of [
    README.replace('## First group', '#### First group'),
    README.replace('## First group', '# First group'),
    README.replace('## First group\n\n', ''),
  ]) {
    assert.throws(() => parseReadmeCatalog(readme, README_FILE), /must be under a level-2 or level-3 section heading/);
  }
});

test('separate README sections with the same heading stay separate and keep their order', () => {
  const repeated = [
    '# Test Skills',
    '',
    'A small library for script tests.',
    '',
    '## Repeated group',
    '',
    '| Skill | What it covers |',
    '|---|---|',
    '| [`zeta-skill`](skills/design/ui/zeta-skill/SKILL.md) | Zeta summary. |',
    '',
    '## Middle group',
    '',
    '| Skill | What it covers |',
    '|---|---|',
    '| [`gamma-skill`](skills/coding/gamma-skill/SKILL.md) | Gamma summary. |',
    '',
    '## Repeated group',
    '',
    '| Skill | What it covers |',
    '|---|---|',
    '| [`alpha-skill`](skills/design/ui/alpha-skill/SKILL.md) | Alpha summary. |',
    '',
  ].join('\n');
  const catalog = parseReadmeCatalog(repeated, README_FILE);
  assert.deepEqual(catalog.groups.map((group) => group.heading), ['Repeated group', 'Middle group', 'Repeated group']);
  assert.deepEqual(
    catalog.groups.map((group) => group.entries.map((entry) => entry.name)),
    [['zeta-skill'], ['gamma-skill'], ['alpha-skill']],
  );
});

test('missing duplicate or mislabeled README entries are rejected', async (t) => {
  const missingRoot = await makeRoot(t);
  await writeLibrary(missingRoot);
  const readme = await readFile(path.join(missingRoot, 'README.md'), 'utf8');
  await writeFile(path.join(missingRoot, 'README.md'), readme.replace(/^\| \[`gamma-skill`\].*\n/m, ''), 'utf8');
  await assert.rejects(() => generateIndex(missingRoot), /skill 'skills\/coding\/gamma-skill\/SKILL\.md' is missing/);

  const duplicateRoot = await makeRoot(t);
  await writeLibrary(duplicateRoot);
  const duplicateReadme = await readFile(path.join(duplicateRoot, 'README.md'), 'utf8');
  await writeFile(
    path.join(duplicateRoot, 'README.md'),
    duplicateReadme.replace('## Second group', '## First group').replace('| [`gamma-skill`](skills/coding/gamma-skill/SKILL.md)', '| [`alpha-skill`](skills/design/ui/alpha-skill/SKILL.md)'),
    'utf8',
  );
  await assert.rejects(() => generateIndex(duplicateRoot), /listed more than once/);

  const labelRoot = await makeRoot(t);
  await writeLibrary(labelRoot);
  const labelReadme = await readFile(path.join(labelRoot, 'README.md'), 'utf8');
  await writeFile(path.join(labelRoot, 'README.md'), labelReadme.replace('[`zeta-skill`]', '[`wrong-label`]'), 'utf8');
  await assert.rejects(() => generateIndex(labelRoot), /link label 'wrong-label' does not match frontmatter name 'zeta-skill'/);

  const unknownRoot = await makeRoot(t);
  await writeLibrary(unknownRoot);
  const unknownReadme = await readFile(path.join(unknownRoot, 'README.md'), 'utf8');
  await writeFile(
    path.join(unknownRoot, 'README.md'),
    unknownReadme.replace('| [`gamma-skill`](skills/coding/gamma-skill/SKILL.md) | Gamma table summary. |', '| [`ghost-skill`](skills/coding/ghost-skill/SKILL.md) | Ghost summary. |'),
    'utf8',
  );
  await assert.rejects(() => generateIndex(unknownRoot), /missing file 'skills\/coding\/ghost-skill\/SKILL\.md'/);
});

test('invalid skill keeps existing index intact', async (t) => {
  const root = await makeRoot(t);
  await writeLibrary(root);
  await writeSkill(root, 'skills/design/ui/alpha-skill', 'alpha-skill', '"Bad \\ud800 escape"');
  const indexPath = path.join(root, 'llm.txt');
  const previous = 'previous index\n';
  await writeFile(indexPath, previous, 'utf8');
  await assert.rejects(() => generateIndex(root), SkillFormatError);
  assert.equal(await readFile(indexPath, 'utf8'), previous);
  assert.deepEqual((await readdir(root)).filter((name) => name.startsWith('.llm.txt.')), []);
});

test('corrupt index is replaced and no temporary file remains', async (t) => {
  const root = await makeRoot(t);
  await writeLibrary(root);
  await writeFile(path.join(root, 'llm.txt'), Buffer.from([0xff, 0xfe]));
  assert.deepEqual(await generateIndex(root), { changed: true, skillCount: 3, index: 'llm.txt' });
  assert.match(await readFile(path.join(root, 'llm.txt'), 'utf8'), /- \[zeta-skill\]\(skills\/design\/ui\/zeta-skill\/SKILL\.md\): Zeta table summary\./);
  assert.deepEqual((await readdir(root)).filter((name) => name.startsWith('.llm.txt.')), []);
});

test('code blocks and comments are ignored', () => {
  const text = [
    '~~~markdown',
    '[Fenced broken](missing-fenced.md)',
    '~~~',
    '``Use `[Inline broken](missing-inline.md)` in prose``',
    '<!-- [Comment only](absent-in-comment.md) -->',
    '    [Indented code](absent-in-indented-code.md)',
    '',
    '[Real link](README.md)',
  ].join('\n');
  assert.deepEqual(extractMarkdownDestinations(text), ['README.md']);
});

test('inline destinations and references are resolved', () => {
  const text = [
    '[Guide with spaces](<guide folder/Guide (v1).md>)',
    '[Guide with parentheses](guide-folder/Guide-(v2).md)',
    '[Escaped destination](guide\\(v1\\).md)',
    '[Reference][guide]',
    '',
    '[guide]: <guide folder/Guide (v3).md>',
    '[multiline]:',
    '  guide-folder/Next-line.md',
    '',
    '[multiline]',
  ].join('\n');
  assert.deepEqual(extractMarkdownDestinations(text), [
    'guide%20folder/Guide%20(v1).md',
    'guide-folder/Guide-(v2).md',
    'guide(v1).md',
    'guide%20folder/Guide%20(v3).md',
    'guide-folder/Next-line.md',
  ]);
});

test('nested image and link are both returned', () => {
  assert.deepEqual(
    extractMarkdownDestinations('[![Badge](absent-nested-image.png)](README.md)'),
    ['README.md', 'absent-nested-image.png'],
  );
});

test('inline code comment opener does not hide later links', () => {
  const text = [
    'Use `<!--` to start an HTML comment.',
    '',
    '[Broken after](absent-after-inline-comment-token.md)',
    '',
    'Then `-->` closes the displayed example.',
    '',
    '[Still checked](README.md)',
  ].join('\n');
  assert.deepEqual(extractMarkdownDestinations(text), ['absent-after-inline-comment-token.md', 'README.md']);
});

test('list continuation paragraph is not treated as code', () => {
  const text = '- Item\n\n    [Broken in list paragraph](absent-list-paragraph.md)\n';
  assert.deepEqual(extractMarkdownDestinations(text), ['absent-list-paragraph.md']);
});

test('reference definitions inside containers and multiline labels are resolved', () => {
  const text = [
    '> [quoted]: absent-quoted.md',
    '',
    '- [listed]: absent-list.md',
    '',
    '[line one',
    'line two]: absent-multiline.md',
    '',
    '[escaped\\]]: absent-escaped.md',
    '',
    '[quoted] [listed] [line one line two] [escaped\\]]',
    '',
  ].join('\n');
  assert.deepEqual(extractMarkdownDestinations(text), [
    'absent-quoted.md',
    'absent-list.md',
    'absent-multiline.md',
    'absent-escaped.md',
  ]);
});

test('table links are checked', () => {
  const text = '| Guide |\n| --- |\n| [Table link](absent-table.md) |\n';
  assert.deepEqual(extractMarkdownDestinations(text), ['absent-table.md']);
});

test('validateRepository accepts a complete library', async (t) => {
  const root = await makeRoot(t);
  await makeValidatedLibrary(root);
  const result = await validateRepository(root);
  assert.deepEqual(result.errors, []);
  assert.equal(result.skillCount, 3);
  assert.ok(result.checkedLinks > 0);
});

test('validateRepository reports a missing README without throwing and reports other missing documents', async (t) => {
  const missingReadmeRoot = await makeRoot(t);
  await makeValidatedLibrary(missingReadmeRoot);
  await rm(path.join(missingReadmeRoot, 'README.md'));
  const withoutReadme = await validateRepository(missingReadmeRoot);
  assert.deepEqual(withoutReadme.errors, ['README.md: required document is missing']);

  const missingDocumentRoot = await makeRoot(t);
  await makeValidatedLibrary(missingDocumentRoot);
  await rm(path.join(missingDocumentRoot, 'AGENTS.md'));
  const withoutAgents = await validateRepository(missingDocumentRoot);
  assert.ok(withoutAgents.errors.includes('missing required document: AGENTS.md'));
});

test('validateRepository checks directory names, description limits, related headings, and index freshness', async (t) => {
  const nameRoot = await makeRoot(t);
  await makeValidatedLibrary(nameRoot);
  await writeSkill(nameRoot, 'skills/design/ui/zeta-skill', 'zeta-other', '"Use when checking zeta."');
  const nameReadme = await readFile(path.join(nameRoot, 'README.md'), 'utf8');
  await writeFile(path.join(nameRoot, 'README.md'), nameReadme.replace('[`zeta-skill`]', '[`zeta-other`]'), 'utf8');
  await generateIndex(nameRoot);
  assert.ok((await validateRepository(nameRoot)).errors.includes(
    "skills/design/ui/zeta-skill/SKILL.md: frontmatter name 'zeta-other' does not match directory 'zeta-skill'",
  ));

  const descriptionRoot = await makeRoot(t);
  await makeValidatedLibrary(descriptionRoot);
  await writeSkill(descriptionRoot, 'skills/design/ui/zeta-skill', 'zeta-skill', JSON.stringify('A'.repeat(501)));
  assert.ok((await validateRepository(descriptionRoot)).errors.includes(
    'skills/design/ui/zeta-skill/SKILL.md: description has 501 characters; maximum is 500',
  ));

  const relatedRoot = await makeRoot(t);
  await makeValidatedLibrary(relatedRoot);
  await writeFile(
    path.join(relatedRoot, 'skills/design/ui/zeta-skill/SKILL.md'),
    '---\nname: zeta-skill\ndescription: "Use when checking zeta."\nmetadata:\n  author: "test-author"\n  version: "1.0.0"\n---\n\n# Example\n\n```markdown\n## Related skills\n```\n',
    'utf8',
  );
  assert.ok((await validateRepository(relatedRoot)).errors.includes(
    "skills/design/ui/zeta-skill/SKILL.md: missing '## Related skills' heading",
  ));

  const staleRoot = await makeRoot(t);
  await makeValidatedLibrary(staleRoot);
  const staleIndex = await readFile(path.join(staleRoot, 'llm.txt'), 'utf8');
  await writeFile(path.join(staleRoot, 'llm.txt'), `${staleIndex}\nextra\n`, 'utf8');
  assert.ok((await validateRepository(staleRoot)).errors.includes('llm.txt: index is out of date; run npm run generate'));
});

test('validateRepository catches escaped CJK descriptions and unsafe or wrongly cased links', async (t) => {
  const cjkRoot = await makeRoot(t);
  await makeValidatedLibrary(cjkRoot);
  await writeSkill(cjkRoot, 'skills/design/ui/zeta-skill', 'zeta-skill', '"\\u4e2d\\u6587"');
  assert.ok((await validateRepository(cjkRoot)).errors.some((error) => error.includes(
    'skills/design/ui/zeta-skill/SKILL.md:1: CJK characters are not allowed',
  )));

  const linkRoot = await makeRoot(t);
  await makeValidatedLibrary(linkRoot);
  await writeFile(
    path.join(linkRoot, 'AGENTS.md'),
    '# Agent notes\n\n[Wrong case](readme.md)\n\n[Bad NUL](bad%00name.md)\n',
    'utf8',
  );
  const linkErrors = (await validateRepository(linkRoot)).errors;
  assert.ok(linkErrors.includes("AGENTS.md: broken local Markdown link 'readme.md'"));
  assert.ok(linkErrors.includes("AGENTS.md: local link contains a control character 'bad%00name.md'"));
});
