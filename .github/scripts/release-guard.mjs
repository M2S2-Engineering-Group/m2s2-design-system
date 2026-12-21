// .github/scripts/release-guard.mjs

export function normalizeDeps(pkgJson) {
  const merged = {
    ...(pkgJson?.dependencies ?? {}),
    ...(pkgJson?.peerDependencies ?? {}),
  };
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
