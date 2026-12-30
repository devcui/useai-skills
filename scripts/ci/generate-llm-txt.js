import { randomUUID } from 'node:crypto';
import { readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const INDEX_FILE = 'llm.txt';
export const README_FILE = 'README.md';
export const SKILL_FILE = 'SKILL.md';
export const UPSTREAM_MARKER_FILE = 'UPSTREAM.md';
export const DIRECTORY_INDEX_FILE = 'README.md';
export const DIRECTORY_INDEX_MARKER = '<!-- Generated directory index: edit the root README.md and run `npm run generate`. -->';

const SKILLS_DIRECTORY = 'skills';
const NAME_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const FIELD_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
const YAML_NON_STRING_NAMES = new Set(['null', 'true', 'false', 'yes', 'no', 'on', 'off', 'y', 'n']);
const UNSAFE_SCALAR_PATTERN = /[\p{Cc}\p{Cs}\p{Zl}\p{Zp}]/u;
const UTF8_DECODER = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
const MARKDOWN_ENGINE = new MarkdownIt('commonmark').enable('table');
const REQUIRED_METADATA_FIELDS = ['author', 'version'];

/**
 * @typedef {{ name: string, description: string, metadata: Record<string, string>, relativePath: string }} Skill
 * @typedef {{ name: string, description: string, relativePath: string }} CatalogEntry
 * @typedef {{ heading: string, note?: string, entries: CatalogEntry[] }} CatalogGroup
 * @typedef {{ title: string, description: string, groups: CatalogGroup[], collectionDescriptions: Record<string, string> }} ReadmeCatalog
 * @typedef {{ root: string, readmePath: string, skillsPath: string, title: string, description: string, groups: CatalogGroup[], collectionDescriptions: Record<string, string>, skills: Skill[] }} IndexSource
 */

export class SkillFormatError extends Error {
  /** @param {string} message */
  constructor(message) {
    super(message);
    this.name = 'SkillFormatError';
  }
}

/** @param {string} a @param {string} b @returns {number} */
function compareText(a, b) {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

/** @param {string} root @param {string} filePath @returns {string} */
export function toDisplayPath(root, filePath) {
  return path.relative(root, filePath).split(path.sep).join('/');
}

/**
 * @param {string} filePath
 * @param {string} displayPath
 * @returns {Promise<string>}
 */
export async function readUtf8File(filePath, displayPath) {
  const bytes = await readFile(filePath);
  try {
    return UTF8_DECODER.decode(bytes);
  } catch (error) {
    throw new SkillFormatError(`${displayPath}: not valid UTF-8`);
  }
}

/**
 * @param {string} rawValue
 * @param {string} relativePath
 * @param {string} key
 * @returns {string}
 */
export function parseScalar(rawValue, relativePath, key) {
  const value = rawValue.trim();
  if (!value) throw new SkillFormatError(`${relativePath}: frontmatter field '${key}' is empty`);
  if (!value.startsWith('"')) {
    throw new SkillFormatError(`${relativePath}: frontmatter field '${key}' must be a double-quoted JSON string`);
  }
  let decoded;
  try {
    decoded = JSON.parse(value);
  } catch (error) {
    throw new SkillFormatError(`${relativePath}: invalid double-quoted JSON string for '${key}'`);
  }
  if (typeof decoded !== 'string') {
    throw new SkillFormatError(`${relativePath}: frontmatter field '${key}' must be a string`);
  }
  if (!decoded.trim()) throw new SkillFormatError(`${relativePath}: frontmatter field '${key}' is empty`);
  if (UNSAFE_SCALAR_PATTERN.test(decoded)) {
    throw new SkillFormatError(
      `${relativePath}: frontmatter field '${key}' contains an unsafe control, line-separator, or surrogate character`,
    );
  }
  return decoded;
}

/**
 * @param {string} rawValue
 * @param {string} relativePath
 * @returns {string}
 */
export function parseName(rawValue, relativePath) {
  const name = rawValue.trim();
  if (!name) throw new SkillFormatError(`${relativePath}: frontmatter field 'name' is empty`);
  if (name.length > 64 || !NAME_PATTERN.test(name) || YAML_NON_STRING_NAMES.has(name)) {
    throw new SkillFormatError(
      `${relativePath}: name must be an unquoted lowercase kebab-case identifier starting with a letter and must not be a YAML null or boolean keyword`,
    );
  }
  return name;
}

/**
 * @param {string} line
 * @param {string} relativePath
 * @param {string} context
 * @returns {{ key: string, value: string }}
 */
function parseKeyValue(line, relativePath, context) {
  const separatorIndex = line.indexOf(':');
  const key = separatorIndex === -1 ? '' : line.slice(0, separatorIndex);
  if (!separatorIndex || !FIELD_PATTERN.test(key)) {
    throw new SkillFormatError(`${relativePath}: invalid ${context} line: ${JSON.stringify(line)}`);
  }
  return { key, value: line.slice(separatorIndex + 1) };
}

/**
 * @param {string} text
 * @param {string} relativePath
 * @returns {Skill}
 */
export function parseSkillText(text, relativePath) {
  const lines = text.split(/\r?\n/);
  if (lines[0] !== '---') throw new SkillFormatError(`${relativePath}: frontmatter must start with ---`);
  const closingIndex = lines.indexOf('---', 1);
  if (closingIndex === -1) throw new SkillFormatError(`${relativePath}: frontmatter is missing its closing ---`);
  const fields = new Map();
  let metadata = null;
  for (const line of lines.slice(1, closingIndex)) {
    if (line.startsWith('  ')) {
      if (metadata === null) {
        throw new SkillFormatError(`${relativePath}: unexpected indented frontmatter line: ${JSON.stringify(line)}`);
      }
      const { key, value } = parseKeyValue(line.slice(2), relativePath, 'metadata');
      if (metadata.has(key)) throw new SkillFormatError(`${relativePath}: duplicate metadata field '${key}'`);
      metadata.set(key, parseScalar(value, relativePath, `metadata.${key}`));
      continue;
    }
    const { key, value } = parseKeyValue(line, relativePath, 'frontmatter');
    if (fields.has(key)) {
      throw new SkillFormatError(`${relativePath}: duplicate frontmatter field '${key}'`);
    }
    if (key === 'metadata') {
      if (value.trim()) {
        throw new SkillFormatError(`${relativePath}: frontmatter field 'metadata' must be a two-space-indented block mapping`);
      }
      metadata = new Map();
      fields.set(key, metadata);
      continue;
    }
    fields.set(key, key === 'name' ? parseName(value, relativePath) : parseScalar(value, relativePath, key));
  }
  if ([...fields.keys()].join(',') !== 'name,description,metadata') {
    throw new SkillFormatError(`${relativePath}: frontmatter must contain name, description, and metadata in that order`);
  }
  for (const field of REQUIRED_METADATA_FIELDS) {
    if (!metadata.has(field)) {
      throw new SkillFormatError(`${relativePath}: frontmatter metadata is missing required field '${field}'`);
    }
  }
  if (!lines.slice(closingIndex + 1).join('\n').trim()) {
    throw new SkillFormatError(`${relativePath}: skill body is empty`);
  }
  return {
    name: fields.get('name'),
    description: fields.get('description'),
    metadata: Object.fromEntries(metadata),
    relativePath,
  };
}

/** @param {string} directoryPath @param {string} fileName @returns {Promise<string[]>} */
async function findFilesNamed(directoryPath, fileName) {
  const dirents = await readdir(directoryPath, { withFileTypes: true });
  const files = [];
  for (const entry of [...dirents].sort((a, b) => compareText(a.name, b.name))) {
    if (!entry.isDirectory() && !entry.isFile()) continue;
    const entryPath = path.join(directoryPath, entry.name);
    if (entry.isDirectory()) files.push(...(await findFilesNamed(entryPath, fileName)));
    else if (entry.name === fileName) files.push(entryPath);
  }
  return files;
}

/**
 * A complete upstream suite is marked by UPSTREAM.md at its root. Its root
 * SKILL.md is the one catalog guide; upstream files and nested SKILL.md files
 * stay untouched supporting content and are not discovered as extra guides.
 * @param {string} directoryPath
 * @returns {Promise<string[]>}
 */
async function findSkillFiles(directoryPath) {
  const dirents = await readdir(directoryPath, { withFileTypes: true });
  if (dirents.some((entry) => entry.isFile() && entry.name === UPSTREAM_MARKER_FILE)) {
    return dirents.some((entry) => entry.isFile() && entry.name === SKILL_FILE)
      ? [path.join(directoryPath, SKILL_FILE)]
      : [];
  }
  const files = [];
  for (const entry of [...dirents].sort((a, b) => compareText(a.name, b.name))) {
    const entryPath = path.join(directoryPath, entry.name);
    if (entry.isDirectory()) files.push(...(await findSkillFiles(entryPath)));
    else if (entry.isFile() && entry.name === SKILL_FILE) files.push(entryPath);
  }
  return files;
}

/**
 * Find the roots of marked complete upstream suites without descending into them.
 * @param {string} directoryPath
 * @returns {Promise<string[]>}
 */
export async function findUpstreamSuites(directoryPath) {
  const dirents = await readdir(directoryPath, { withFileTypes: true });
  if (dirents.some((entry) => entry.isFile() && entry.name === UPSTREAM_MARKER_FILE)) {
    return [directoryPath];
  }
  const suites = [];
  for (const entry of [...dirents].sort((a, b) => compareText(a.name, b.name))) {
    if (entry.isDirectory()) suites.push(...(await findUpstreamSuites(path.join(directoryPath, entry.name))));
  }
  return suites;
}

/** @param {string} root @returns {Promise<{ skillsPath: string, skills: Skill[] }>} */
export async function loadSkills(root) {
  const skillsPath = path.join(root, SKILLS_DIRECTORY);
  let stats;
  try {
    stats = await stat(skillsPath);
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      throw new SkillFormatError(`${SKILLS_DIRECTORY}: skills directory does not exist`);
    }
    throw error;
  }
  if (!stats.isDirectory()) throw new SkillFormatError(`${SKILLS_DIRECTORY}: skills path is not a directory`);
  const skillFiles = await findSkillFiles(skillsPath);
  if (skillFiles.length === 0) throw new SkillFormatError(`${SKILLS_DIRECTORY}: no skills found`);
  const skills = [];
  for (const filePath of skillFiles) {
    const relativePath = toDisplayPath(root, filePath);
    skills.push(parseSkillText(await readUtf8File(filePath, relativePath), relativePath));
  }
  return { skillsPath, skills };
}

/** @param {import('markdown-it').Token | undefined} token @returns {string} */
function plainText(token) {
  if (!token) return '';
  let text = '';
  for (const child of token.children ?? []) {
    if (child.type === 'text' || child.type === 'code_inline') text += child.content;
    else if (child.type === 'softbreak' || child.type === 'hardbreak') text += ' ';
  }
  return text.trim();
}

/** @param {import('markdown-it').Token} token @returns {{ href: string, label: string } | null} */
function firstLink(token) {
  let href = null;
  let label = '';
  for (const child of token.children ?? []) {
    if (child.type === 'link_open') {
      href = child.attrGet('href');
      label = '';
    } else if (child.type === 'link_close' && href !== null) {
      return { href, label: label.trim() };
    } else if (href !== null && (child.type === 'text' || child.type === 'code_inline')) {
      label += child.content;
    }
  }
  return null;
}

/** @param {import('markdown-it').Token[]} tokens @param {number} start @returns {{ rows: import('markdown-it').Token[][][], end: number }} */
function readTable(tokens, start) {
  const rows = [];
  let row = null;
  let cell = null;
  let index = start + 1;
  for (; index < tokens.length && tokens[index].type !== 'table_close'; index += 1) {
    const token = tokens[index];
    if (token.type === 'tr_open') row = [];
    else if (token.type === 'th_open' || token.type === 'td_open') cell = [];
    else if (token.type === 'th_close' || token.type === 'td_close') {
      if (row === null || cell === null) throw new SkillFormatError(`${README_FILE}: malformed Markdown table`);
      row.push(cell);
      cell = null;
    } else if (token.type === 'tr_close') {
      if (row === null) throw new SkillFormatError(`${README_FILE}: malformed Markdown table`);
      rows.push(row);
      row = null;
    } else if (token.type === 'inline' && cell !== null) cell.push(token);
  }
  return { rows, end: index };
}

/** @param {string} href @returns {string | null} */
function skillPathFromHref(href) {
  if (!/\.md(?:[?#].*)?$/.test(href)) return null;
  const withoutFragment = href.split('#', 1)[0].split('?', 1)[0];
  let decoded;
  try {
    decoded = decodeURIComponent(withoutFragment);
  } catch (error) {
    throw new SkillFormatError(`${README_FILE}: invalid percent-encoding in skill link '${href}'`);
  }
  if (!decoded.endsWith(`/${SKILL_FILE}`)) return null;
  return path.posix.normalize(decoded);
}

/**
 * Build the index from top-level README headings and tables. A table row whose first cell links
 * to a `SKILL.md` contributes one entry. Each contiguous section under a level-two or level-three
 * heading is its own group, even when two sections share a title.
 * @param {string} text
 * @param {string} displayPath
 * @returns {ReadmeCatalog}
 */
export function parseReadmeCatalog(text, displayPath = README_FILE) {
  const tokens = MARKDOWN_ENGINE.parse(text, {});
  let title = '';
  let description = '';
  let heading = '';
  let inFirstSection = false;
  let currentGroup = null;
  let pendingNote = [];
  let tableSeenInSection = false;
  const groups = [];
  const collectionDescriptions = {};
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    if (token.type === 'heading_open') {
      if (token.level !== 0) continue;
      const inline = tokens[index + 1];
      const headingText = plainText(inline);
      if (!title && token.tag === 'h1') {
        title = headingText;
        heading = '';
        currentGroup = null;
      } else if (token.tag === 'h2' || token.tag === 'h3') {
        if (!title) throw new SkillFormatError(`${displayPath}: section heading appears before the level-one title`);
        inFirstSection = true;
        heading = headingText;
        currentGroup = null;
      } else {
        inFirstSection = true;
        heading = '';
        currentGroup = null;
      }
      pendingNote = [];
      tableSeenInSection = false;
      index += 1;
      continue;
    }
    if (token.type === 'paragraph_open' && token.level === 0) {
      if (title && !description && !inFirstSection) {
        description = plainText(tokens[index + 1]);
        continue;
      }
      if (title && heading && !tableSeenInSection) {
        const note = plainText(tokens[index + 1]);
        if (note) pendingNote.push(note);
      }
      continue;
    }
    if (token.type !== 'table_open' || token.level !== 0) continue;
    tableSeenInSection = true;
    const table = readTable(tokens, index);
    index = table.end;
    if (
      table.rows.length > 0 &&
      table.rows[0].length >= 2 &&
      plainText(table.rows[0][0][0]) === 'Collection entry' &&
      plainText(table.rows[0][1][0]) === 'Description'
    ) {
      for (const cells of table.rows.slice(1)) {
        if (cells.length < 2) throw new SkillFormatError(`${displayPath}: collection description row needs two cells`);
        const collectionName = plainText(cells[0][0]);
        const collectionDescription = plainText(cells[1][0]);
        if (!/^useai-[a-z0-9-]+$/.test(collectionName)) {
          throw new SkillFormatError(`${displayPath}: invalid collection entry '${collectionName}'`);
        }
        if (!collectionDescription) {
          throw new SkillFormatError(`${displayPath}: collection entry '${collectionName}' has no description`);
        }
        if (Object.hasOwn(collectionDescriptions, collectionName)) {
          throw new SkillFormatError(`${displayPath}: collection entry '${collectionName}' is listed more than once`);
        }
        collectionDescriptions[collectionName] = collectionDescription;
      }
      pendingNote = [];
      continue;
    }
    for (const cells of table.rows) {
      if (cells.length < 2 || cells[0].length === 0) continue;
      const link = firstLink(cells[0][0]);
      if (link === null) continue;
      const relativePath = skillPathFromHref(link.href);
      if (relativePath === null) continue;
      if (!heading) {
        throw new SkillFormatError(`${displayPath}: skill link '${link.href}' must be under a level-2 or level-3 section heading`);
      }
      const entry = { name: link.label, description: plainText(cells[1][0]), relativePath };
      if (!entry.name) throw new SkillFormatError(`${displayPath}: skill link '${link.href}' has no link label`);
      if (!entry.description) throw new SkillFormatError(`${displayPath}: skill '${entry.name}' has no description`);
      if (currentGroup === null) {
        currentGroup = { heading, entries: [] };
        if (pendingNote.length > 0) currentGroup.note = pendingNote.join(' ');
        groups.push(currentGroup);
      }
      currentGroup.entries.push(entry);
    }
    pendingNote = [];
  }
  if (!title) throw new SkillFormatError(`${displayPath}: missing level-one title`);
  if (!description) throw new SkillFormatError(`${displayPath}: missing introduction paragraph`);
  if (groups.length === 0) throw new SkillFormatError(`${displayPath}: no skill table rows found`);
  return { title, description, groups, collectionDescriptions };
}

/**
 * @param {string} root
 * @returns {Promise<IndexSource>}
 */
export async function loadIndexSource(root) {
  const readmePath = path.join(root, README_FILE);
  let readme;
  try {
    readme = await readUtf8File(readmePath, README_FILE);
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      throw new SkillFormatError(`${README_FILE}: required document is missing`);
    }
    throw error;
  }
  const catalog = parseReadmeCatalog(readme);
  const { skillsPath, skills } = await loadSkills(root);
  const byPath = new Map(skills.map((skill) => [skill.relativePath, skill]));
  const listedPaths = new Set();
  for (const group of catalog.groups) {
    for (const entry of group.entries) {
      const skill = byPath.get(entry.relativePath);
      if (!skill) throw new SkillFormatError(`${README_FILE}: skill table links to missing file '${entry.relativePath}'`);
      if (listedPaths.has(entry.relativePath)) {
        throw new SkillFormatError(`${README_FILE}: skill '${entry.relativePath}' is listed more than once`);
      }
      if (entry.name !== skill.name) {
        throw new SkillFormatError(`${README_FILE}: link label '${entry.name}' does not match frontmatter name '${skill.name}'`);
      }
      listedPaths.add(entry.relativePath);
    }
  }
  const missing = skills.filter((skill) => !listedPaths.has(skill.relativePath));
  if (missing.length > 0) {
    throw new SkillFormatError(`${README_FILE}: skill '${missing[0].relativePath}' is missing from the catalog tables`);
  }
  return {
    root,
    readmePath,
    skillsPath,
    title: catalog.title,
    description: catalog.description,
    groups: catalog.groups,
    collectionDescriptions: catalog.collectionDescriptions,
    skills,
  };
}

/** @param {IndexSource} source @returns {string} */
export function renderIndex(source) {
  const lines = [`# ${source.title}`, '', `> ${source.description}`];
  for (const group of source.groups) {
    lines.push('', `## ${group.heading}`, '');
    for (const entry of group.entries) {
      lines.push(`- [${entry.name}](${entry.relativePath}): ${entry.description}`);
    }
  }
  return `${lines.join('\n')}\n`;
}

/** @param {string} value @returns {string} */
function tableCell(value) {
  return value.replace(/\s+/g, ' ').replaceAll('|', '\\|').trim();
}

/**
 * Render one README.md navigation index for every catalog container directory.
 * Directories with SKILL.md are guides, and resource folders inside guides
 * are left untouched.
 * @param {IndexSource} source
 * @returns {Map<string, string>}
 */
export function renderDirectoryIndexes(source) {
  const skillDirectories = [...new Set(source.skills.map((skill) => path.posix.dirname(skill.relativePath)))];
  /** @type {Map<string, Set<string>>} */
  const containers = new Map();
  for (const skillDirectory of skillDirectories) {
    let directory = path.posix.dirname(skillDirectory);
    while (directory === 'skills' || directory.startsWith('skills/')) {
      if (!containers.has(directory)) containers.set(directory, new Set());
      if (directory === 'skills') break;
      directory = path.posix.dirname(directory);
    }
  }
  for (const directory of containers.keys()) {
    if (directory === 'skills') continue;
    containers.get(path.posix.dirname(directory))?.add(directory);
  }

  /** @param {string} directory @returns {number} */
  const countUnder = (directory) =>
    source.skills.filter((skill) => skill.relativePath.startsWith(`${directory}/`)).length;

  const indexes = new Map();
  for (const directory of [...containers.keys()].sort()) {
    const rootReadme = path.posix.relative(directory, README_FILE);
    const childDirectories = [...containers.get(directory)].sort();
    const directGroups = source.groups
      .map((group) => ({
        ...(group.note ? { note: group.note } : {}),
        heading: group.heading,
        entries: group.entries.filter(
          (entry) => path.posix.dirname(path.posix.dirname(entry.relativePath)) === directory,
        ),
      }))
      .filter((group) => group.entries.length > 0);
    const lines = [
      DIRECTORY_INDEX_MARKER,
      '',
      `# ${directory}`,
      '',
      `This is a generated navigation index for the guides under this directory. The canonical catalog is the root [README.md](${rootReadme}); update that catalog and run \`npm run generate\` instead of editing this file.`,
      '',
      `Guides in this directory tree: ${countUnder(directory)}.`,
    ];
    if (childDirectories.length > 0) {
      lines.push('', '## Subdirectories', '', '| Directory | What it covers | Guides |', '| --- | --- | --- |');
      for (const child of childDirectories) {
        const childName = path.posix.basename(child);
        const childGroups = source.groups.filter((group) =>
          group.entries.some((entry) => entry.relativePath.startsWith(`${child}/`)),
        );
        const directChildGroups = childGroups.filter((group) =>
          group.entries.some(
            (entry) => path.posix.dirname(path.posix.dirname(entry.relativePath)) === child,
          ),
        );
        const directSummary = directChildGroups.map((group) => group.note ?? group.heading).join(' ');
        const nestedHeadings = childGroups
          .filter((group) => !directChildGroups.includes(group))
          .map((group) => group.heading);
        const summary = [
          ...(directSummary ? [directSummary] : []),
          ...(nestedHeadings.length > 0 ? [`Deeper groups: ${nestedHeadings.join('; ')}.`] : []),
        ].join(' ');
        lines.push(`| [${childName}/](${childName}/README.md) | ${tableCell(summary)} | ${countUnder(child)} |`);
      }
    }
    for (const group of directGroups) {
      lines.push('', `## ${group.heading}`);
      if (group.note) lines.push('', group.note);
      lines.push('', '| Skill | What it covers |', '| --- | --- |');
      for (const entry of group.entries) {
        const link = path.posix.relative(directory, entry.relativePath);
        lines.push(`| [\`${entry.name}\`](${link}) | ${tableCell(entry.description)} |`);
      }
    }
    indexes.set(`${directory}/${DIRECTORY_INDEX_FILE}`, `${lines.join('\n')}\n`);
  }
  return indexes;
}

/**
 * Write the navigation README.md file for each skill container directory.
 * @param {string} root
 * @returns {Promise<{ changed: boolean, readmeCount: number, removedCount: number }>}
 */
export async function generateDirectoryIndexes(root) {
  const source = await loadIndexSource(root);
  const indexes = renderDirectoryIndexes(source);
  let changed = false;
  for (const [relativePath, content] of indexes) {
    const filePath = path.join(root, ...relativePath.split('/'));
    let previous = null;
    try {
      previous = UTF8_DECODER.decode(await readFile(filePath));
    } catch (error) {
      const code = error instanceof Error && 'code' in error ? error.code : null;
      if (code === 'ENOENT' || error instanceof TypeError) previous = null;
      else throw error;
    }
    if (previous === content) continue;
    const temporaryPath = path.join(path.dirname(filePath), `.README.md.${process.pid}.${randomUUID()}.tmp`);
    try {
      await writeFile(temporaryPath, content, { encoding: 'utf8', flag: 'wx', flush: true });
      await rename(temporaryPath, filePath);
    } catch (error) {
      await rm(temporaryPath, { force: true });
      throw error;
    }
    changed = true;
  }
  let removedCount = 0;
  for (const filePath of await findFilesNamed(source.skillsPath, DIRECTORY_INDEX_FILE)) {
    if (indexes.has(toDisplayPath(root, filePath))) continue;
    let content;
    try {
      content = UTF8_DECODER.decode(await readFile(filePath));
    } catch (error) {
      const code = error instanceof Error && 'code' in error ? error.code : null;
      if (code === 'ENOENT' || error instanceof TypeError) continue;
      throw error;
    }
    if (!content.startsWith(DIRECTORY_INDEX_MARKER)) continue;
    await rm(filePath, { force: true });
    removedCount += 1;
    changed = true;
  }
  return { changed, readmeCount: indexes.size, removedCount };
}

/**
 * @param {string} root
 * @returns {Promise<{ changed: boolean, skillCount: number, index: string }>}
 */
export async function generateIndex(root) {
  const source = await loadIndexSource(root);
  const rendered = renderIndex(source);
  const indexPath = path.join(root, INDEX_FILE);
  let previous = null;
  try {
    previous = UTF8_DECODER.decode(await readFile(indexPath));
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') previous = null;
    else if (error instanceof TypeError) previous = null;
    else throw error;
  }
  const result = { changed: previous !== rendered, skillCount: source.skills.length, index: INDEX_FILE };
  if (!result.changed) return result;
  const temporaryPath = path.join(root, `.${INDEX_FILE}.${process.pid}.${randomUUID()}.tmp`);
  try {
    await writeFile(temporaryPath, rendered, { encoding: 'utf8', flag: 'wx', flush: true });
    await rename(temporaryPath, indexPath);
  } catch (error) {
    await rm(temporaryPath, { force: true });
    throw error;
  }
  return result;
}

export async function main() {
  try {
    const result = await generateIndex(ROOT);
    const directoryResult = await generateDirectoryIndexes(ROOT);
    console.log(result.changed ? `wrote ${result.index} (${result.skillCount} skills)` : `index is already up to date (${result.skillCount} skills)`);
    console.log(
      directoryResult.changed
        ? `updated directory indexes (${directoryResult.readmeCount} expected, ${directoryResult.removedCount} obsolete removed)`
        : `directory indexes are already up to date (${directoryResult.readmeCount})`,
    );
    return 0;
  } catch (error) {
    if (error instanceof SkillFormatError) {
      console.error(`error: ${error.message}`);
      return 1;
    }
    throw error;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  process.exitCode = await main();
}
