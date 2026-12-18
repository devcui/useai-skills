import { cpSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadSkills, ROOT } from './generate-llm-txt.js';

export const PACKAGE_SKILLS_DIR = path.join('dist', 'skills');

/**
 * Build the flat, leaf-only skill tree shipped in the npm package.
 * The published layout must be dist/skills/<name>/SKILL.md so that
 * package-based skill managers can discover every skill.
 */
export async function buildPackageSkills(root = ROOT) {
  const { skills } = await loadSkills(root);
  if (skills.length === 0) {
    throw new Error('No skills found to package.');
  }

  const sorted = [...skills].sort((left, right) => left.name.localeCompare(right.name, 'en'));
  const seen = new Set();
  for (const skill of sorted) {
    if (seen.has(skill.name)) {
      throw new Error(`Duplicate skill name "${skill.name}" cannot be packaged.`);
    }
    seen.add(skill.name);
  }

  const outputDir = path.join(root, PACKAGE_SKILLS_DIR);
  rmSync(outputDir, { recursive: true, force: true });
  mkdirSync(outputDir, { recursive: true });

  for (const skill of sorted) {
    const sourceDir = path.dirname(path.resolve(root, skill.relativePath));
    cpSync(sourceDir, path.join(outputDir, skill.name), { recursive: true });
  }

  return { count: sorted.length, outputDir };
}

async function main() {
  const { count, outputDir } = await buildPackageSkills();
  console.log(`Built ${count} skills in ${path.relative(process.cwd(), outputDir) || '.'}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
