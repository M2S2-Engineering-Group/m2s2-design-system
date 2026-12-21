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

export function parsePackageJson(content) {
  if (content === undefined || !content.trim()) return undefined;
  // Intentionally not caught here: invalid JSON is a hard failure (the script should
  // crash with a non-zero exit), not silently treated as "no deps changed".
  return JSON.parse(content);
}

export function shouldSkipAsPrivate(basePkgJson, headPkgJson) {
  if (headPkgJson?.private !== true) {
    // A package becoming public in this PR must still be evaluated, not grandfathered
    // in as exempt just because it used to be private.
    return false;
  }
  // Head is private. Skip unless this PR is the one making it private: a package with
  // no base-ref history (brand new, like this repo's own storybook-shared) was never
  // published and is exempt; an existing package that was public at base is not —
  // that's the escape hatch a PR could otherwise use to dodge the check.
  return basePkgJson === undefined || basePkgJson?.private === true;
}

function readPackageJsonAt(ref, path) {
  let content;
  try {
    content = execFileSync('git', ['show', `${ref}:${path}`], { encoding: 'utf8' });
  } catch {
    // git show fails when the path doesn't exist at this ref — treat as no deps.
    return undefined;
  }
  return parsePackageJson(content);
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
    const basePkg = readPackageJsonAt(mergeBase, path);
    const headPkg = readPackageJsonAt(HEAD_SHA, path);
    if (shouldSkipAsPrivate(basePkg, headPkg)) continue;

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
