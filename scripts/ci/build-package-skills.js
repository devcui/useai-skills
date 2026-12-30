import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  SKILL_FILE,
  UPSTREAM_MARKER_FILE,
  loadIndexSource,
  renderDirectoryIndexes,
  ROOT,
  toDisplayPath,
} from './generate-llm-txt.js';
import { extractMarkdownDestinations } from './validate-skills.js';

export const PACKAGE_SKILLS_DIR = path.join('dist', 'skills');
const OWNERSHIP_HEADING = '## Visual role and token handoff';
const SOURCE_OWNERSHIP_LINK = '../../../../README.md#visual-role-and-token-handoff';
const PACKAGED_OWNERSHIP_LINK = '../../../SKILL.md#visual-role-and-token-handoff';
const MAX_DESCRIPTION_LENGTH = 500;
const CATEGORY_LABEL_OVERRIDES = new Map([['3d', '3D'], ['music', 'Composition Studio']]);

/** @param {string} category @returns {string} */
function labelForCategory(category) {
  const override = CATEGORY_LABEL_OVERRIDES.get(category);
  if (override) return override;
  return category
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

/** @param {string} label @param {string} summary @returns {string} */
function renderDescription(label, summary) {
  const detail = summary.replace(/\s+/g, ' ').trim().replace(/\.+$/, '');
  const description =
    `Use when a task needs USEAI ${label} guidance: ${detail}; ` +
    'start with this SKILL.md index, then open only the guides the task needs.';
  if (description.length > MAX_DESCRIPTION_LENGTH) {
    throw new Error(`Generated description for ${label} exceeds ${MAX_DESCRIPTION_LENGTH} characters.`);
  }
  return description;
}

/**
 * @typedef {{ name: string, description: string, relativePath: string }} GuideIndexEntry
 * @typedef {{ heading: string, note: string, indexFile: string | null, entries: GuideIndexEntry[] }} GuideIndexGroup
 * @typedef {{ category: string, name: string, label: string, descriptionBody: string, groups: GuideIndexGroup[], count: number }} CategoryHub
 */

/** @param {string} heading @returns {string} */
function slugifyHeading(heading) {
  return (
    heading
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'group'
  );
}

/**
 * Assign one stable file name per group inside a category.
 * @param {Omit<GuideIndexGroup, 'indexFile'>[]} groups
 * @returns {GuideIndexGroup[]}
 */
function assignGroupIndexFiles(groups) {
  const used = new Set();
  return groups.map((group) => {
    if (group.entries.every((entry) => entry.relativePath.split('/').length === 2)) {
      return { ...group, indexFile: null };
    }
    const base = slugifyHeading(group.heading);
    let slug = base;
    let suffix = 2;
    while (used.has(slug)) {
      slug = `${base}-${suffix}`;
      suffix += 1;
    }
    used.add(slug);
    return { ...group, indexFile: `indexes/${slug}.md` };
  });
}

/**
 * @param {CategoryHub} hub
 * @param {CategoryHub[]} hubs
 * @returns {string}
 */
function renderHubSkill(hub, hubs) {
  const { label, groups, name: hubName, descriptionBody } = hub;
  const relatedHubs = hubs.filter((otherHub) => otherHub.name !== hubName);
  const lines = [
    '---',
    `name: ${hubName}`,
    `description: ${JSON.stringify(renderDescription(label, descriptionBody))}`,
    'metadata:',
    '  author: "devcui"',
    '  version: "1.0.0"',
    '---',
    '',
    `# USEAI ${label} guides`,
    '',
    `This SKILL.md is the entry point for the USEAI ${label} collection. Start with the index below.`,
    '',
    '## How to use this skill',
    '',
    '1. Use the group summaries to choose the group or groups whose scope matches the task.',
    '2. For each chosen group, read its group index under `indexes/` when one is linked, then choose the one to three guides whose descriptions match the task; if the group lists guides directly, choose from those rows. Read only those guides, not the whole collection.',
    '3. Open a guide from its `references/.../SKILL.md` path as a supporting document. These guides are not separately registered skills.',
    '4. When a guide names another skill or guide, check its group index and this entry first. If it is not here, open the matching `useai-*` entry under Related skills and load only the guide the task needs.',
    '5. If nothing in this index fits, continue with your normal approach. A guide never overrides the user or verified repository conventions.',
    '',
    '## Guide index',
  ];
  for (const group of groups) {
    lines.push('', `### ${group.heading}`, '', group.note, '');
    if (group.indexFile) {
      lines.push(`Guides in this group: ${group.entries.length}. Read [the group index](${group.indexFile}).`);
    } else {
      lines.push(`Guides in this group: ${group.entries.length}.`);
      for (const entry of group.entries) {
        lines.push(
          `- **${entry.name}**: ${entry.description} Read [references/${entry.relativePath}](references/${entry.relativePath}).`,
        );
      }
    }
  }
  lines.push(
    '',
    '## Related skills',
    '',
    'Other USEAI category entries index guides that this collection may hand off to:',
    '',
    ...(relatedHubs.length > 0
      ? relatedHubs.map((otherHub) => `- \`${otherHub.name}\`: ${otherHub.label} guides.`)
      : ['- No other USEAI category entries are packaged.']),
  );
  return `${lines.join('\n')}\n`;
}

/**
 * @param {CategoryHub} hub
 * @param {GuideIndexGroup} group
 * @returns {string}
 */
function renderGroupIndex(hub, group) {
  const lines = [
    `# ${group.heading}`,
    '',
    `This is a guide index for the ${hub.label} collection. Return to [${hub.name}](../SKILL.md) to choose another group.`,
    '',
    group.note,
    '',
    `Guides in this group: ${group.entries.length}.`,
    '',
    '| Skill | What it covers |',
    '| --- | --- |',
  ];
  for (const entry of group.entries) {
    const referencePath = `../references/${entry.relativePath}`;
    lines.push(`| [\`${entry.name}\`](${referencePath}) | ${entry.description.replaceAll('|', '\\|')} |`);
  }
  return `${lines.join('\n')}\n`;
}

/** @param {string} text @returns {string} */
function renderOwnershipSection(text) {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trimEnd() === OWNERSHIP_HEADING);
  if (start === -1) {
    throw new Error(`README.md: missing '${OWNERSHIP_HEADING}' section required by packaged guide links.`);
  }
  let end = start + 1;
  while (end < lines.length && !/^##\s/.test(lines[end])) end += 1;
  return `${lines.slice(start, end).join('\n').trimEnd()}\n`;
}

/** @param {string} directory @returns {string[]} */
function findFiles(directory, suffix) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...findFiles(entryPath, suffix));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(suffix)) files.push(entryPath);
  }
  return files;
}

/**
 * A raw upstream file sits inside a directory carrying UPSTREAM.md and is not
 * that suite root's SKILL.md or UPSTREAM.md. Those preserved files keep their
 * original links; local wrapper and index files remain checked.
 * @param {string} filePath
 * @param {string} stopDirectory
 * @returns {boolean}
 */
function isRawUpstreamFile(filePath, stopDirectory) {
  const resolvedFile = path.resolve(filePath);
  const stop = path.resolve(stopDirectory);
  let cursor = path.dirname(resolvedFile);
  while (cursor === stop || cursor.startsWith(`${stop}${path.sep}`)) {
    if (existsSync(path.join(cursor, UPSTREAM_MARKER_FILE))) {
      return resolvedFile !== path.join(cursor, SKILL_FILE) && resolvedFile !== path.join(cursor, UPSTREAM_MARKER_FILE);
    }
    if (cursor === stop) return false;
    const parent = path.dirname(cursor);
    if (parent === cursor) return false;
    cursor = parent;
  }
  return false;
}

/**
 * The seven visual-role links in source point four levels up to the repository
 * README. In a category hub the same guides sit three levels below SKILL.md.
 * Rewrite those links and count them so the hub can carry the ownership section.
 * @param {string} hubDirectory @returns {number}
 */
function fixOwnershipLinks(hubDirectory) {
  let rewritten = 0;
  for (const filePath of findFiles(path.join(hubDirectory, 'references'), '.md')) {
    if (isRawUpstreamFile(filePath, hubDirectory)) continue;
    const text = readFileSync(filePath, 'utf8');
    if (!text.includes(SOURCE_OWNERSHIP_LINK)) continue;
    writeFileSync(filePath, text.replaceAll(SOURCE_OWNERSHIP_LINK, PACKAGED_OWNERSHIP_LINK), 'utf8');
    rewritten += text.split(SOURCE_OWNERSHIP_LINK).length - 1;
  }
  return rewritten;
}

/** @param {string} href @returns {boolean} */
function isExternalDestination(href) {
  return href.startsWith('#') || href.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(href);
}

/**
 * @param {string} rootDirectory
 * @param {string} relativePath
 * @returns {boolean}
 */
function hasExactCase(rootDirectory, relativePath) {
  let cursor = rootDirectory;
  for (const part of relativePath.split(path.sep).filter(Boolean)) {
    let names;
    try {
      names = readdirSync(cursor);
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
 * @param {string} directory
 * @returns {number}
 */
export function assertPackagedLocalLinks(directory) {
  const rootDirectory = path.resolve(directory);
  const errors = [];
  let checked = 0;
  for (const filePath of findFiles(directory, '.md')) {
    if (isRawUpstreamFile(filePath, directory)) continue;
    const text = readFileSync(filePath, 'utf8');
    for (const href of extractMarkdownDestinations(text)) {
      if (!href || isExternalDestination(href)) continue;
      const rawTarget = href.split('#', 1)[0].split('?', 1)[0];
      if (!rawTarget) continue;
      let decodedTarget;
      try {
        decodedTarget = decodeURIComponent(rawTarget);
      } catch {
        errors.push(`${toDisplayPath(directory, filePath)}: invalid percent-encoding in local link '${href}'`);
        continue;
      }
      const targetPath = path.resolve(path.dirname(filePath), decodedTarget);
      const relativeTarget = path.relative(rootDirectory, targetPath);
      if (relativeTarget === '..' || relativeTarget.startsWith(`..${path.sep}`) || path.isAbsolute(relativeTarget)) {
        errors.push(`${toDisplayPath(directory, filePath)}: local link escapes packaged payload '${href}'`);
        continue;
      }
      checked += 1;
      if (!existsSync(targetPath) || !hasExactCase(rootDirectory, relativeTarget)) {
        errors.push(`${toDisplayPath(directory, filePath)}: broken local link '${href}'`);
      }
    }
  }
  if (errors.length > 0) {
    const shown = errors.slice(0, 10).join('\n');
    const more = errors.length > 10 ? `\n... and ${errors.length - 10} more` : '';
    throw new Error(`Packaged guide links did not resolve:\n${shown}${more}`);
  }
  return checked;
}

/**
 * Build standard SKILL.md entry skills, one per top-level source collection.
 * Each entry's SKILL.md is its own index; guides live under references/ as
 * supporting documents. Only the entry directories are discoverable skills.
 * @param {string} [root]
 * @returns {Promise<{ count: number, outputDir: string, hubs: { name: string, count: number }[] }>}
 */
export async function buildPackageSkills(root = ROOT) {
  const source = await loadIndexSource(root);
  if (source.skills.length === 0) {
    throw new Error('No skills found to package.');
  }

  const seenNames = new Set();
  /** @type {Map<string, Set<string>>} */
  const categories = new Map();
  for (const skill of source.skills) {
    const parts = skill.relativePath.split('/');
    if (parts[0] !== 'skills' || parts.length < 3) {
      throw new Error(`${skill.relativePath}: a skill must live under skills/<category>/ to be packaged.`);
    }
    const category = parts[1];
    if (seenNames.has(skill.name)) {
      throw new Error(`Duplicate skill name "${skill.name}" cannot be packaged.`);
    }
    seenNames.add(skill.name);
    if (!categories.has(category)) categories.set(category, new Set());
    categories.get(category).add(skill.relativePath);
  }

  const readmeText = readFileSync(path.join(root, 'README.md'), 'utf8');
  let ownershipSection;

  /** @type {CategoryHub[]} */
  const hubs = [];
  for (const category of [...categories.keys()].sort()) {
    const name = `useai-${category}`;
    if (seenNames.has(name)) {
      throw new Error(`Packaged hub name "${name}" conflicts with a source skill name.`);
    }
    const descriptionBody = source.collectionDescriptions[name];
    if (!descriptionBody) {
      throw new Error(
        `README.md: packaged collection entry "${name}" needs a description row in the "Collection entry | Description" table.`,
      );
    }
    const paths = categories.get(category);
    const groups = [];
    let count = 0;
    for (const group of source.groups) {
      const entries = [];
      for (const entry of group.entries) {
        if (!paths.has(entry.relativePath)) continue;
        const prefix = `skills/${category}/`;
        if (!entry.relativePath.startsWith(prefix)) {
          throw new Error(`${entry.relativePath}: catalog entry is not under ${prefix}.`);
        }
        entries.push({ ...entry, relativePath: entry.relativePath.slice(prefix.length) });
        count += 1;
      }
      if (entries.length > 0) {
        if (!group.note?.trim()) {
          throw new Error(
            `Catalog group "${group.heading}" in ${category} needs an introductory paragraph explaining which tasks belong to the group.`,
          );
        }
        groups.push({
          note: group.note.trim(),
          heading: group.heading,
          entries,
        });
      }
    }
    if (count !== paths.size) {
      throw new Error(`Catalog listed ${count} guides for ${category}, but ${paths.size} skills were found.`);
    }
    hubs.push({
      category,
      name,
      label: labelForCategory(category),
      descriptionBody,
      groups: assignGroupIndexFiles(groups),
      count,
    });
  }
  if (new Set(hubs.map((hub) => hub.name)).size !== hubs.length) {
    throw new Error('Packaged hub names must be unique.');
  }
  for (const entryName of Object.keys(source.collectionDescriptions)) {
    if (!hubs.some((hub) => hub.name === entryName)) {
      throw new Error(`README.md: collection entry "${entryName}" does not match any packaged category.`);
    }
  }

  // Render every hub and group index before writing anything to disk.
  const rendered = hubs.map((hub) => ({
    ...hub,
    skillText: renderHubSkill(hub, hubs),
    guideIndexes: hub.groups
      .filter((group) => group.indexFile)
      .map((group) => ({ path: group.indexFile, content: renderGroupIndex(hub, group) })),
  }));
  const directoryIndexPaths = new Set(renderDirectoryIndexes(source).keys());
  const absoluteRoot = path.resolve(root);

  const outputDir = path.join(root, PACKAGE_SKILLS_DIR);
  const outputParent = path.dirname(outputDir);
  mkdirSync(outputParent, { recursive: true });
  const stagingDir = mkdtempSync(path.join(outputParent, '.skills-build-'));
  try {
    for (const hub of rendered) {
      const hubDirectory = path.join(stagingDir, hub.name);
      mkdirSync(hubDirectory, { recursive: true });
      cpSync(path.join(source.skillsPath, hub.category), path.join(hubDirectory, 'references'), {
        recursive: true,
        filter: (src) => !directoryIndexPaths.has(toDisplayPath(absoluteRoot, path.resolve(src))),
      });
      const rewrittenLinks = fixOwnershipLinks(hubDirectory);
      let skillText = hub.skillText;
      if (rewrittenLinks > 0) {
        ownershipSection ??= renderOwnershipSection(readmeText);
        skillText += `\n${ownershipSection}`;
      }
      writeFileSync(path.join(hubDirectory, 'SKILL.md'), skillText, 'utf8');
      for (const guideIndex of hub.guideIndexes) {
        const indexPath = path.join(hubDirectory, guideIndex.path);
        mkdirSync(path.dirname(indexPath), { recursive: true });
        writeFileSync(indexPath, guideIndex.content, 'utf8');
      }
    }

    assertPackagedLocalLinks(stagingDir);

    const previousDir = `${stagingDir}-previous`;
    const hadPrevious = existsSync(outputDir);
    if (hadPrevious) renameSync(outputDir, previousDir);
    try {
      renameSync(stagingDir, outputDir);
    } catch (error) {
      if (hadPrevious && existsSync(previousDir) && !existsSync(outputDir)) {
        renameSync(previousDir, outputDir);
      }
      throw error;
    }
    if (hadPrevious) rmSync(previousDir, { recursive: true, force: true });
  } finally {
    if (existsSync(stagingDir)) rmSync(stagingDir, { recursive: true, force: true });
  }

  return {
    count: source.skills.length,
    outputDir,
    hubs: rendered.map((hub) => ({ name: hub.name, count: hub.count })),
  };
}

async function main() {
  const { count, outputDir, hubs } = await buildPackageSkills();
  console.log(`Built ${hubs.length} category skills with ${count} guides in ${path.relative(process.cwd(), outputDir) || '.'}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
