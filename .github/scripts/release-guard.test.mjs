// .github/scripts/release-guard.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeDeps,
  depsChanged,
  titleSatisfiesRelease,
  parsePackageJson,
  shouldSkipAsPrivate,
} from './release-guard.mjs';

test('normalizeDeps merges dependencies and peerDependencies, sorted', () => {
  const pkg = { peerDependencies: { b: '2.0.0' }, dependencies: { a: '1.0.0' } };
  assert.deepEqual(Object.keys(normalizeDeps(pkg)), ['dep:a', 'peer:b']);
});

test('depsChanged detects a dependencies change even when the same package name also appears unchanged in peerDependencies', () => {
  const base = { dependencies: { shared: '1.0.0' }, peerDependencies: { shared: '2.0.0' } };
  const head = { dependencies: { shared: '1.0.1' }, peerDependencies: { shared: '2.0.0' } };
  assert.equal(depsChanged(base, head), true);
});

test('normalizeDeps treats a missing package.json as no deps', () => {
  assert.deepEqual(normalizeDeps(undefined), {});
});

test('depsChanged is false when dependencies are identical', () => {
  const pkg = { dependencies: { chartjs: '^4.0.0' } };
  assert.equal(depsChanged(pkg, { dependencies: { chartjs: '^4.0.0' } }), false);
});

test('depsChanged is true when a runtime dependency version changes', () => {
  const base = { dependencies: { chartjs: '^4.0.0' } };
  const head = { dependencies: { chartjs: '^4.1.0' } };
  assert.equal(depsChanged(base, head), true);
});

test('depsChanged is false when only devDependencies change', () => {
  const base = { dependencies: { chartjs: '^4.0.0' }, devDependencies: { sass: '1.108.0' } };
  const head = { dependencies: { chartjs: '^4.0.0' }, devDependencies: { sass: '1.109.0' } };
  assert.equal(depsChanged(base, head), false);
});

test('titleSatisfiesRelease accepts fix/feat/perf with optional scope', () => {
  assert.equal(titleSatisfiesRelease('fix(deps): bump chart.js'), true);
  assert.equal(titleSatisfiesRelease('feat: add new button variant'), true);
  assert.equal(titleSatisfiesRelease('perf(ng-lib): memoize selector'), true);
});

test('titleSatisfiesRelease rejects chore and other types', () => {
  assert.equal(titleSatisfiesRelease('chore(deps): bump chart.js'), false);
  assert.equal(titleSatisfiesRelease('docs: update readme'), false);
});

test('parsePackageJson returns undefined for empty content', () => {
  assert.equal(parsePackageJson(''), undefined);
  assert.equal(parsePackageJson(undefined), undefined);
});

test('parsePackageJson parses valid JSON content', () => {
  assert.deepEqual(parsePackageJson('{"dependencies":{"a":"1.0.0"}}'), { dependencies: { a: '1.0.0' } });
});

test('parsePackageJson throws on invalid JSON content, rather than silently treating it as no deps', () => {
  assert.throws(() => parsePackageJson('not valid json'));
});

test('shouldSkipAsPrivate is true only when both base and head are private', () => {
  assert.equal(shouldSkipAsPrivate({ private: true }, { private: true }), true);
});

test('shouldSkipAsPrivate is false when an existing public package is flipped to private in this PR', () => {
  // Catches the escape hatch whether the base package explicitly said private:false
  // or simply omitted the field (both mean "was public").
  assert.equal(shouldSkipAsPrivate({ private: false }, { private: true }), false);
  assert.equal(shouldSkipAsPrivate({}, { private: true }), false);
});

test('shouldSkipAsPrivate is true for a brand-new package introduced as private in this PR', () => {
  // A package with no base-ref history (basePkgJson undefined) has never been published —
  // matches this repo's own storybook-shared, which is private with no release history.
  // Must not be confused with the escape-hatch case above, which requires an existing
  // public package at base.
  assert.equal(shouldSkipAsPrivate(undefined, { private: true }), true);
});

test('shouldSkipAsPrivate is false when base was private but the PR makes the package public', () => {
  // A package becoming public in this very PR must still be evaluated, not grandfathered in as exempt.
  assert.equal(shouldSkipAsPrivate({ private: true }, { private: false }), false);
});
