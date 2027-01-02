import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, loadSkills } from './ci/generate-llm-txt.js';

const UPSTREAMS_DIR = '.upstreams';
const GITHUB_URL_PATTERN = /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/;
const COMMIT_SHA_PATTERN = /^[0-9a-f]{40}$/i;

/**
 * Parse CLI arguments for sync-upstreams.
 * @param {string[]} argv
 */
function parseArgs(argv) {
  let apply = false;
  let json = false;
  let only = null;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--apply') apply = true;
    else if (arg === '--list') apply = false;
    else if (arg === '--json') json = true;
    else if (arg === '--only') {
      only = argv[i + 1] ?? null;
      if (!only) throw new Error('--only requires a skill name');
      i += 1;
    } else if (arg === '--help' || arg === '-h') {
      return { help: true, apply: false, json: false, only: null };
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return { help: false, apply, json, only };
}

/**
 * Collect thin-index skills with pinned GitHub repository metadata.
 * @param {string} root
 */
export async function listIndexedUpstreams(root = ROOT) {
  const { skills } = await loadSkills(root);
  return skills
    .filter((skill) => {
      const { mode, source, source_commit: commit } = skill.metadata;
      return (
        mode === 'index'
        && typeof source === 'string'
        && GITHUB_URL_PATTERN.test(source)
        && typeof commit === 'string'
        && COMMIT_SHA_PATTERN.test(commit)
      );
    })
    .map((skill) => ({
      name: skill.name,
      source: skill.metadata.source.replace(/\/$/, ''),
      source_commit: skill.metadata.source_commit,
      version: skill.metadata.version,
      license: skill.metadata.license ?? 'unspecified',
      skillPath: skill.relativePath,
    }));
}

/**
 * Shallow-fetch a pinned upstream repository into .upstreams/<name>.
 * Never writes inside skills/.
 * @param {{ name: string, source: string, source_commit: string }} entry
 * @param {string} root
 */
function syncUpstream(entry, root) {
  const targetDir = path.join(root, UPSTREAMS_DIR, entry.name);
  mkdirSync(path.dirname(targetDir), { recursive: true });
  if (existsSync(targetDir)) rmSync(targetDir, { recursive: true, force: true });
  mkdirSync(targetDir, { recursive: true });
  execFileSync('git', ['init', '--quiet'], { cwd: targetDir, stdio: 'inherit' });
  execFileSync('git', ['remote', 'add', 'origin', `${entry.source}.git`], { cwd: targetDir, stdio: 'inherit' });
  execFileSync('git', ['fetch', '--depth', '1', 'origin', entry.source_commit], { cwd: targetDir, stdio: 'inherit' });
  execFileSync('git', ['checkout', '--quiet', '--detach', 'FETCH_HEAD'], { cwd: targetDir, stdio: 'inherit' });
  return targetDir;
}

export async function main(argv = process.argv.slice(2)) {
  const options = parseArgs(argv);
  if (options.help) {
    console.log(
      [
        'Usage: node scripts/sync-upstreams.js [--list] [--json] [--only <skill-name>] [--apply]',
        '',
        'Lists or optionally fetches pinned GitHub upstream repositories referenced by',
        'SKILL.md files with metadata.mode = "index". --apply checks out into .upstreams/.',
      ].join('\n'),
    );
    return 0;
  }

  let entries = await listIndexedUpstreams(ROOT);
  if (options.only) {
    entries = entries.filter((entry) => entry.name === options.only);
    if (entries.length === 0) {
      console.error(`error: no indexed upstream skill named '${options.only}'`);
      return 1;
    }
  }

  if (!options.apply) {
    if (options.json) {
      console.log(JSON.stringify(entries, null, 2));
      return 0;
    }
    console.log(`Indexed GitHub upstreams (${entries.length}):`);
    for (const entry of entries) {
      console.log(
        `- ${entry.name} @ ${entry.source_commit.slice(0, 12)} (${entry.license}) -> ${entry.source} [${entry.skillPath}]`,
      );
    }
    return 0;
  }

  for (const entry of entries) {
    console.log(`Syncing ${entry.name} (${entry.source} @ ${entry.source_commit.slice(0, 12)})...`);
    const targetDir = syncUpstream(entry, ROOT);
    console.log(`  checked out -> ${path.relative(ROOT, targetDir)}`);
  }
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  process.exitCode = await main();
}
