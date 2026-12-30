import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import {
  INDEX_FILE,
  README_FILE,
  ROOT,
  SKILL_FILE,
  UPSTREAM_MARKER_FILE,
  SkillFormatError,
  findUpstreamSuites,
  loadIndexSource,
  readUtf8File,
  renderDirectoryIndexes,
  renderIndex,
  toDisplayPath,
} from './generate-llm-txt.js';

export const MAX_DESCRIPTION_LENGTH = 500;
const CJK_PATTERN = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
const UNSAFE_LINK_CHARACTER_PATTERN = /[\p{Cc}]/u;
const CHECKED_SUFFIXES = new Set(['.md', '.txt', '.svg', '.json']);
const REQUIRED_DOCUMENTS = [README_FILE, 'AGENTS.md', 'CONTRIBUTING.md', 'LICENSE', INDEX_FILE];
const MARKDOWN_ENGINE = new MarkdownIt('commonmark').enable('table');

/**
 * A marked upstream suite keeps its original files. Its wrapper SKILL.md and
 * UPSTREAM.md are local index files and stay subject to the normal checks; the
 * remaining upstream text and Markdown links are intentionally preserved.
 * @param {string} root
 * @param {string[]} suiteDirectories
 * @returns {(displayPath: string) => boolean}
 */
function createRawUpstreamClassifier(root, suiteDirectories) {
  const suites = suiteDirectories.map((directory) => toDisplayPath(root, directory));
  return (displayPath) => {
    const suite = suites.find((entry) => displayPath === entry || displayPath.startsWith(`${entry}/`));
    if (!suite) return false;
    return displayPath !== `${suite}/${SKILL_FILE}` && displayPath !== `${suite}/${UPSTREAM_MARKER_FILE}`;
  };
}

/** @param {string} a @param {string} b @returns {number} */
function compareText(a, b) {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

/**
 * @param {string} text
 * @returns {number}
 */
function lineAt(text, offset) {
  let line = 1;
  for (let index = 0; index < offset; index += 1) {
    if (text.charCodeAt(index) === 10) line += 1;
  }
  return line;
}

/**
 * @param {string} displayPath
 * @param {string} text
 * @param {string[]} errors
 */
function checkNoCjk(displayPath, text, errors) {
  const match = CJK_PATTERN.exec(text);
  if (match && match.index !== undefined) {
    errors.push(`${displayPath}:${lineAt(text, match.index)}: CJK characters are not allowed in the English library`);
  }
}

/**
 * @param {import('markdown-it').Token} token
 * @param {string[]} destinations
 */
function collectDestinations(token, destinations) {
  if (token.type === 'link_open') {
    const href = token.attrGet('href');
    if (href !== null) destinations.push(href);
  } else if (token.type === 'image') {
    const source = token.attrGet('src');
    if (source !== null) destinations.push(source);
  }
  for (const child of token.children ?? []) collectDestinations(child, destinations);
}

/**
 * @param {string} text
 * @returns {string[]}
 */
export function extractMarkdownDestinations(text) {
  const destinations = [];
  for (const token of MARKDOWN_ENGINE.parse(text, {})) collectDestinations(token, destinations);
  return destinations;
}

/**
 * @param {string} text
 * @returns {boolean}
 */
export function hasRelatedSkillsHeading(text) {
  const tokens = MARKDOWN_ENGINE.parse(text, {});
  for (let index = 0; index < tokens.length - 1; index += 1) {
    const token = tokens[index];
    const inline = tokens[index + 1];
    if (
      token.type === 'heading_open'
      && token.level === 0
      && token.tag === 'h2'
      && inline.type === 'inline'
      && inline.content.trim() === 'Related skills'
    ) {
      return true;
    }
  }
  return false;
}

/**
 * @param {string} filePath
 * @param {string} displayPath
 * @param {string[]} errors
 * @returns {Promise<string | null>}
 */
async function readCheckedFile(filePath, displayPath, errors) {
  try {
    return await readUtf8File(filePath, displayPath);
  } catch (error) {
    if (error instanceof SkillFormatError) {
      if (!errors.includes(error.message)) errors.push(error.message);
      return null;
    }
    throw error;
  }
}

/** @param {string} directoryPath @returns {Promise<string[]>} */
async function walkFiles(directoryPath) {
  const dirents = await readdir(directoryPath, { withFileTypes: true });
  const files = [];
  for (const entry of [...dirents].sort((a, b) => compareText(a.name, b.name))) {
    const entryPath = path.join(directoryPath, entry.name);
    if (entry.isDirectory()) files.push(...(await walkFiles(entryPath)));
    else if (entry.isFile()) files.push(entryPath);
  }
  return files;
}

/**
 * @param {string} root
 * @param {import('./generate-llm-txt.js').IndexSource} source
 * @param {string[]} errors
 */
async function validateSkillTree(root, source, errors) {
  const isRawUpstreamFile = createRawUpstreamClassifier(root, await findUpstreamSuites(source.skillsPath));
  const skillDirectories = new Set(source.skills.map((skill) => path.dirname(path.resolve(root, skill.relativePath))));
  const directoryIndexPaths = new Set(
    [...renderDirectoryIndexes(source).keys()].map((relativePath) => path.resolve(root, relativePath)),
  );
  const seenNames = new Map();
  for (const skill of source.skills) {
    const directoryName = path.basename(path.dirname(skill.relativePath));
    if (directoryName !== skill.name) {
      errors.push(`${skill.relativePath}: frontmatter name '${skill.name}' does not match directory '${directoryName}'`);
    }
    if (seenNames.has(skill.name)) {
      errors.push(`${skill.relativePath}: duplicate skill name '${skill.name}' (also in ${seenNames.get(skill.name)})`);
    } else {
      seenNames.set(skill.name, skill.relativePath);
    }
    const descriptionLength = [...skill.description].length;
    if (descriptionLength > MAX_DESCRIPTION_LENGTH) {
      errors.push(`${skill.relativePath}: description has ${descriptionLength} characters; maximum is ${MAX_DESCRIPTION_LENGTH}`);
    }
    checkNoCjk(skill.relativePath, skill.description, errors);
    const text = await readCheckedFile(path.resolve(root, skill.relativePath), skill.relativePath, errors);
    if (text !== null && !hasRelatedSkillsHeading(text)) {
      errors.push(`${skill.relativePath}: missing '## Related skills' heading`);
    }
  }

  const files = await walkFiles(source.skillsPath);
  for (const filePath of files) {
    const displayPath = toDisplayPath(root, filePath);
    let directory = path.dirname(filePath);
    let insideSkill = false;
    while (directory !== source.skillsPath) {
      if (skillDirectories.has(directory)) {
        insideSkill = true;
        break;
      }
      const parent = path.dirname(directory);
      if (parent === directory) break;
      directory = parent;
    }
    if (!insideSkill && !directoryIndexPaths.has(path.resolve(filePath))) {
      errors.push(`${displayPath}: files must live inside a skill directory`);
    }
    if (isRawUpstreamFile(displayPath)) continue;
    if (!CHECKED_SUFFIXES.has(path.extname(filePath).toLowerCase())) continue;
    const text = await readCheckedFile(filePath, displayPath, errors);
    if (text !== null) checkNoCjk(displayPath, text, errors);
  }
}

/**
 * @param {string} root
 * @param {import('./generate-llm-txt.js').IndexSource} source
 * @param {string[]} errors
 */
async function validateDirectoryIndexes(root, source, errors) {
  for (const [relativePath, expected] of renderDirectoryIndexes(source)) {
    const filePath = path.join(root, ...relativePath.split('/'));
    let actual;
    try {
      actual = await readUtf8File(filePath, relativePath);
    } catch (error) {
      if (error instanceof SkillFormatError) {
        if (!errors.includes(error.message)) errors.push(error.message);
        continue;
      }
      if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
        errors.push(`${relativePath}: missing generated directory index; run npm run generate`);
        continue;
      }
      throw error;
    }
    if (actual !== expected) {
      errors.push(`${relativePath}: directory index is out of date; run npm run generate`);
    }
  }
}

/**
 * @param {string} root
 * @param {import('./generate-llm-txt.js').IndexSource} source
 * @param {string[]} errors
 * @returns {Promise<number>}
 */
async function validateLocalLinks(root, source, errors) {
  const isRawUpstreamFile = createRawUpstreamClassifier(root, await findUpstreamSuites(source.skillsPath));
  const markdownFiles = new Set([
    path.join(root, README_FILE),
    path.join(root, 'AGENTS.md'),
    path.join(root, 'CONTRIBUTING.md'),
    path.join(root, INDEX_FILE),
    ...(await walkFiles(source.skillsPath)).filter(
      (filePath) => path.extname(filePath).toLowerCase() === '.md' && !isRawUpstreamFile(toDisplayPath(root, filePath)),
    ),
  ]);
  let checkedLinks = 0;
  const rootResolved = path.resolve(root);
  for (const filePath of [...markdownFiles].sort(compareText)) {
    let fileStats;
    try {
      fileStats = await stat(filePath);
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === 'ENOENT') continue;
      throw error;
    }
    if (!fileStats.isFile()) continue;
    const displayPath = toDisplayPath(root, filePath);
    const text = await readCheckedFile(filePath, displayPath, errors);
    if (text === null) continue;
    for (const destination of extractMarkdownDestinations(text)) {
      if (!destination || destination.startsWith('#') || destination.startsWith('//')) continue;
      if (/^[A-Za-z][A-Za-z0-9+.-]*:/.test(destination)) continue;
      const withoutFragment = destination.split('#', 1)[0];
      const withoutQuery = withoutFragment.split('?', 1)[0];
      if (!withoutQuery) continue;
      let decoded;
      try {
        decoded = decodeURIComponent(withoutQuery);
      } catch (error) {
        errors.push(`${displayPath}: invalid percent-encoding in local link '${destination}'`);
        continue;
      }
      if (UNSAFE_LINK_CHARACTER_PATTERN.test(decoded)) {
        errors.push(`${displayPath}: local link contains a control character '${destination}'`);
        continue;
      }
      const target = decoded.startsWith('/')
        ? path.resolve(rootResolved, `.${decoded}`)
        : path.resolve(path.dirname(filePath), decoded);
      const relativeTarget = path.relative(rootResolved, target);
      if (relativeTarget === '..' || relativeTarget.startsWith(`..${path.sep}`) || path.isAbsolute(relativeTarget)) {
        errors.push(`${displayPath}: local link escapes repository '${destination}'`);
        continue;
      }
      let exists = await hasExactCase(rootResolved, relativeTarget);
      if (exists) {
        try {
          await stat(target);
        } catch (error) {
          const code = error instanceof Error && 'code' in error ? error.code : null;
          if (error instanceof TypeError || code === 'ENOENT' || code === 'ENOTDIR' || code === 'EINVAL') exists = false;
          else throw error;
        }
      }
      if (!exists) {
        errors.push(`${displayPath}: broken local Markdown link '${destination}'`);
        continue;
      }
      checkedLinks += 1;
    }
  }
  return checkedLinks;
}

/**
 * @param {string} root
 * @param {string} relativePath
 * @returns {Promise<boolean>}
 */
async function hasExactCase(root, relativePath) {
  let cursor = root;
  for (const part of relativePath.split(path.sep).filter(Boolean)) {
    let names;
    try {
      names = await readdir(cursor);
    } catch (error) {
      const code = error instanceof Error && 'code' in error ? error.code : null;
      if (code === 'ENOENT' || code === 'ENOTDIR') return false;
      throw error;
    }
    if (!names.includes(part)) return false;
    cursor = path.join(cursor, part);
  }
  return true;
}

/**
 * @param {string} root
 * @returns {Promise<{ errors: string[], checkedLinks: number, skillCount: number, indexName: string }>}
 */
export async function validateRepository(root) {
  /** @type {string[]} */
  const errors = [];
  let source;
  try {
    source = await loadIndexSource(root);
  } catch (error) {
    if (error instanceof SkillFormatError) {
      errors.push(error.message);
      return { errors, checkedLinks: 0, skillCount: 0, indexName: INDEX_FILE };
    }
    throw error;
  }

  for (const documentName of REQUIRED_DOCUMENTS) {
    const filePath = path.join(root, documentName);
    let documentStats = null;
    try {
      documentStats = await stat(filePath);
    } catch (error) {
      if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) throw error;
    }
    if (documentStats === null || !documentStats.isFile()) errors.push(`missing required document: ${documentName}`);
    else if (documentStats.size === 0) errors.push(`required document is empty: ${documentName}`);
  }
  for (const documentName of [README_FILE, 'AGENTS.md', 'CONTRIBUTING.md', INDEX_FILE]) {
    const documentPath = path.join(root, documentName);
    let documentStats = null;
    try {
      documentStats = await stat(documentPath);
    } catch (error) {
      if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) throw error;
    }
    if (documentStats !== null && documentStats.isFile()) {
      const text = await readCheckedFile(documentPath, documentName, errors);
      if (text !== null) checkNoCjk(documentName, text, errors);
    }
  }

  await validateSkillTree(root, source, errors);
  await validateDirectoryIndexes(root, source, errors);
  const checkedLinks = await validateLocalLinks(root, source, errors);

  let currentIndex = null;
  try {
    currentIndex = await readUtf8File(path.join(root, INDEX_FILE), INDEX_FILE);
  } catch (error) {
    if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) {
      if (error instanceof SkillFormatError) errors.push(error.message);
      else throw error;
    }
  }
  if (currentIndex !== null && currentIndex !== renderIndex(source)) {
    errors.push(`${INDEX_FILE}: index is out of date; run npm run generate`);
  }
  return { errors, checkedLinks, skillCount: source.skills.length, indexName: INDEX_FILE };
}

export async function main() {
  const result = await validateRepository(ROOT);
  if (result.errors.length > 0) {
    console.error(`Validation failed with ${result.errors.length} error(s):`);
    for (const error of result.errors) console.error(`- ${error}`);
    return 1;
  }
  console.log(`Validation passed: ${result.skillCount} skills, ${result.checkedLinks} local links, ${result.indexName} is up to date.`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  process.exitCode = await main();
}
