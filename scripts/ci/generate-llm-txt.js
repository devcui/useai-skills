import { randomUUID } from 'node:crypto';
import { readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const INDEX_FILE = 'llm.txt';
export const README_FILE = 'README.md';
export const SKILL_FILE = 'SKILL.md';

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
 * @typedef {{ heading: string, entries: CatalogEntry[] }} CatalogGroup
 * @typedef {{ title: string, description: string, groups: CatalogGroup[] }} ReadmeCatalog
 * @typedef {{ root: string, readmePath: string, skillsPath: string, title: string, description: string, groups: CatalogGroup[], skills: Skill[] }} IndexSource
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

/** @param {string} directoryPath @returns {Promise<string[]>} */
async function findSkillFiles(directoryPath) {
  const dirents = await readdir(directoryPath, { withFileTypes: true });
  const files = [];
  for (const entry of [...dirents].sort((a, b) => compareText(a.name, b.name))) {
    if (!entry.isDirectory() && !entry.isFile()) continue;
    const entryPath = path.join(directoryPath, entry.name);
    if (entry.isDirectory()) files.push(...(await findSkillFiles(entryPath)));
    else if (entry.name === SKILL_FILE) files.push(entryPath);
  }
  return files;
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
  const groups = [];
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
      index += 1;
      continue;
    }
    if (token.type === 'paragraph_open' && token.level === 0 && title && !description && !inFirstSection) {
      description = plainText(tokens[index + 1]);
      continue;
    }
    if (token.type !== 'table_open' || token.level !== 0) continue;
    const table = readTable(tokens, index);
    index = table.end;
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
        groups.push(currentGroup);
      }
      currentGroup.entries.push(entry);
    }
  }
  if (!title) throw new SkillFormatError(`${displayPath}: missing level-one title`);
  if (!description) throw new SkillFormatError(`${displayPath}: missing introduction paragraph`);
  if (groups.length === 0) throw new SkillFormatError(`${displayPath}: no skill table rows found`);
  return { title, description, groups };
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
    console.log(result.changed ? `wrote ${result.index} (${result.skillCount} skills)` : `index is already up to date (${result.skillCount} skills)`);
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
