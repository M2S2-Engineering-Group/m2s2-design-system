// .github/scripts/release-guard.mjs
import { execFileSync } from 'node:child_process';

export function normalizeDeps(pkgJson) {
  const merged = {};
  for (const [name, version] of Object.entries(pkgJson?.dependencies ?? {})) {
    merged[`dep:${name}`] = version;
  }
  for (const [name, version] of Object.entries(pkgJson?.peerDependencies ?? {})) {
    merged[`peer:${name}`] = version;
  }
  return Object.keys(merged)
    .sort()
    .reduce((acc, key) => {
      acc[key] = merged[key];
      return acc;
    }, {});
}

export function depsChanged(basePkgJson, headPkgJson) {
  return JSON.stringify(normalizeDeps(basePkgJson)) !== JSON.stringify(normalizeDeps(headPkgJson));
}

const RELEASE_TITLE_RE = /^(feat|fix|perf)(\([^)]+\))?: /;

export function titleSatisfiesRelease(title) {
  return RELEASE_TITLE_RE.test(title);
}

function readPackageJsonAt(ref, path) {
  try {
    const content = execFileSync('git', ['show', `${ref}:${path}`], { encoding: 'utf8' });
    if (!content.trim()) return undefined;
    return JSON.parse(content);
  } catch {
    return undefined;
  }
}

function run() {
  const { BASE_SHA, HEAD_SHA, PR_TITLE } = process.env;

  const mergeBase = execFileSync('git', ['merge-base', BASE_SHA, HEAD_SHA], { encoding: 'utf8' }).trim();

  const packagePaths = execFileSync('git', ['ls-tree', '-r', '--name-only', HEAD_SHA, '--', 'packages'], {
    encoding: 'utf8',
  })
    .split('\n')
    .filter((path) => /^packages\/[^/]+\/package\.json$/.test(path));

  const changed = [];
  for (const path of packagePaths) {
    const headPkg = readPackageJsonAt(HEAD_SHA, path);
    if (headPkg?.private === true) continue;

    const basePkg = readPackageJsonAt(mergeBase, path);
    if (depsChanged(basePkg, headPkg)) {
      changed.push(headPkg?.name ?? path);
    }
  }

  if (changed.length === 0) {
    process.exit(0);
  }

  if (titleSatisfiesRelease(PR_TITLE)) {
    process.exit(0);
  }

  console.error('The following packages changed runtime dependencies but the PR title does not release them:');
  for (const name of changed) {
    console.error(`  - ${name}`);
  }
  console.error('Suggested title: fix(deps): <describe the dependency change>');
  process.exit(1);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  run();
}
