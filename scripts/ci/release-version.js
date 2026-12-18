import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './generate-llm-txt.js';

export const STABLE_TAG_PATTERN = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const STABLE_VERSION_PATTERN = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const SHA_PATTERN = /^[0-9a-f]{7,40}$/i;

function fail(message) {
  throw new Error(message);
}

export function parseStableVersion(value, label = 'version') {
  const match = STABLE_VERSION_PATTERN.exec(value);
  if (!match) {
    fail(`Invalid ${label} "${value}": expected a stable MAJOR.MINOR.PATCH version without a leading v.`);
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
  };
}

export function versionFromTag(tag) {
  if (!STABLE_TAG_PATTERN.test(tag)) {
    fail(`Invalid release tag "${tag}": expected vMAJOR.MINOR.PATCH.`);
  }
  return tag.slice(1);
}

export function nextPatchVersion(version) {
  const { major, minor, patch } = parseStableVersion(version);
  return `${major}.${minor}.${patch + 1}`;
}

function positiveInteger(value, label) {
  if (!/^[1-9]\d*$/.test(String(value))) {
    fail(`Invalid ${label} "${value}": expected a positive integer.`);
  }
  return Number(value);
}

function validateNightlyDate(date) {
  if (!/^\d{8}$/.test(date)) {
    fail(`Invalid nightly date "${date}": expected YYYYMMDD.`);
  }
  const year = Number(date.slice(0, 4));
  const month = Number(date.slice(4, 6));
  const day = Number(date.slice(6, 8));
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    fail(`Invalid nightly date "${date}": that calendar day does not exist.`);
  }
}

export function nightlyRelease({ baseVersion, date, sha, runNumber, runAttempt }) {
  const next = nextPatchVersion(baseVersion);
  validateNightlyDate(date);
  if (!SHA_PATTERN.test(sha)) {
    fail(`Invalid commit SHA "${sha}": expected 7 to 40 hexadecimal characters.`);
  }
  const shortSha = sha.slice(0, 7).toLowerCase();
  const run = positiveInteger(runNumber, 'run number');
  const attempt = positiveInteger(runAttempt, 'run attempt');
  return {
    version: `${next}-nightly.${date}.g${shortSha}.${run}.${attempt}`,
    tag: `nightly-${date}-g${shortSha}-${run}-${attempt}`,
    prerelease: true,
  };
}

function parseOptions(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (!argument.startsWith('--')) {
      fail(`Unexpected argument "${argument}".`);
    }
    const equals = argument.indexOf('=');
    const key = equals === -1 ? argument.slice(2) : argument.slice(2, equals);
    const value = equals === -1 ? argv[++index] : argument.slice(equals + 1);
    if (value === undefined || value.startsWith('--')) {
      fail(`Missing value for --${key}.`);
    }
    options[key] = value;
  }
  return options;
}

function readPackageVersion(root) {
  const packageJson = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
  return packageJson.version;
}

function printOutputs(outputs) {
  for (const [key, value] of Object.entries(outputs)) {
    console.log(`${key}=${value}`);
  }
}

function main(argv) {
  const [command, ...rest] = argv;
  const options = parseOptions(rest);
  if (command === 'stable') {
    if (!options.tag) {
      fail('Missing --tag for stable release.');
    }
    const version = versionFromTag(options.tag);
    const packageVersion = readPackageVersion(ROOT);
    if (packageVersion !== version) {
      fail(`Tag ${options.tag} does not match package.json version ${packageVersion}. Update the package version before tagging.`);
    }
    printOutputs({ version, tag: options.tag, prerelease: 'false' });
    return;
  }
  if (command === 'nightly') {
    for (const required of ['date', 'sha', 'run-number']) {
      if (!options[required]) {
        fail(`Missing --${required} for nightly release.`);
      }
    }
    const release = nightlyRelease({
      baseVersion: options['base-version'] ?? readPackageVersion(ROOT),
      date: options.date,
      sha: options.sha,
      runNumber: options['run-number'],
      runAttempt: options['run-attempt'] ?? '1',
    });
    printOutputs({ version: release.version, tag: release.tag, prerelease: 'true' });
    return;
  }
  fail('Usage: release-version.js stable --tag vX.Y.Z | nightly --date YYYYMMDD --sha SHA --run-number N [--run-attempt N].');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
