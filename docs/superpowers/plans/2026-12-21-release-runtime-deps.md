# Release Runtime Dependency Changes to npm — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** make Dependabot's runtime dependency bumps actually trigger an npm release (they're currently titled `chore(deps)`, which never releases under this repo's type-gated release rule), add a required CI guard that catches the mistake if it recurs, and publish the backlog of already-merged-but-unreleased fixes.

**Architecture:** no changes to `release.config.js` or `ci.yml`'s existing release job — only `dependabot.yml`'s generated commit titles, `CLAUDE.md`'s documented convention, a new standalone guard workflow, and one content file (`packages/utils/README.md`).

**Tech Stack:** GitHub Actions, Node 24 (matches `ci.yml`), Node's built-in `node:test`/`node:assert` (no new devDependency), `multi-semantic-release` (unchanged, already in place).

**Spec:** `docs/superpowers/specs/2026-12-21-dependabot-ci-auto-merge-design.md` (in `m2s2-ecosystem`) — "The design-system portion" section is this plan's source of truth.

## Global Constraints

- `release-guard.yml` must pass the PR title through `env:`, never interpolate `${{ github.event.pull_request.title }}` directly into a `run:` script body.
- Never edit a package's `version` field by hand — the release job owns it.
- `release-guard.yml` must be a required status check on `main`, not advisory-only.
- Current versions as of this plan: `@m2s2/utils` 1.2.3, `@m2s2/ng-lib` 3.0.0, `@m2s2/react-lib` 2.12.0, `@m2s2/vue-lib` 2.12.0, `@m2s2/models` 2.7.0, `@m2s2/tokens` 2.5.0.
- PR 1 (Tasks 1-3) must merge before the next scheduled Dependabot run (weekly, Sunday).

## Review Focus

- A package whose `package.json` has `"private": true` (if any exist) must never be treated as needing a release — the guard script must exclude private packages from its diff check.
- A PR that changes `devDependencies` only must pass the guard even with a `chore(deps-dev): ...` title — the guard only requires a releasing title when `dependencies`/`peerDependencies` changed.
- A PR titled `fix(deps): ...` that touches only the root `package.json`/lockfile/`overrides` (no `packages/*/package.json` runtime dep change) must still pass — the guard's trigger condition is based on what actually changed under `packages/`, not the title alone.
- A PR whose title is edited after the guard already failed must re-run and can pass on the second check (covered by the `edited` trigger type).
- A merge-base computed against a long-lived feature branch (not just a fresh Dependabot branch) must not false-positive on dependency changes that were already on `main` before the branch existed — this is exactly why the diff is base-vs-head at the merge-base, not base-vs-head of two arbitrary commits.

---

### Task 1: Dependabot commit-message config + CLAUDE.md convention

**Files:**
- Modify: `.github/dependabot.yml`
- Modify: `CLAUDE.md`

**Interfaces:**
- Produces: the `fix(deps): ...` / `chore(deps-dev): ...` title convention that Task 2/3's guard script parses via `titleSatisfiesRelease()`.

- [ ] **Step 1: Edit `.github/dependabot.yml`'s npm block** — add `commit-message` immediately after `schedule`, before `open-pull-requests-limit`:
  ```yaml
  commit-message:
    prefix: "fix"
    prefix-development: "chore"
    include: "scope"
  ```
  Leave `groups`, `ignore`, and the `github-actions` block untouched.

- [ ] **Step 2: Verify the edit**

  Run: `git diff .github/dependabot.yml`
  Expected: only the npm block gained the 4-line `commit-message` key; `github-actions` block unchanged.

- [ ] **Step 3: Append to the end of `CLAUDE.md`'s Publishing section**
  ```markdown

  A package only releases when a commit touches `packages/<name>/` and its type
  is `feat`, `fix` or `perf`. For dependency changes:

  - Changes `dependencies` or `peerDependencies` in any `packages/*/package.json`:
    use `fix(deps): ...`, including batch commits.
  - Changes only `devDependencies`: use `chore(deps-dev): ...`.
  - Changes only the root `package.json`, `overrides` or the lockfile: never
    releases, whatever the type. Root overrides don't reach consumers.

  Never edit a package's `version` by hand. The release job sets it and publishes.
  ```

- [ ] **Step 4: Verify the edit**

  Run: `git diff CLAUDE.md`
  Expected: the new paragraph appears at the end of the Publishing section, nothing else in the file changed.

- [ ] **Step 5: Commit**

  ```bash
  git add .github/dependabot.yml CLAUDE.md
  git commit -m "chore(ci): release runtime dependency bumps"
  ```

---

### Task 2: Release-guard core logic + unit tests

**Files:**
- Create: `.github/scripts/release-guard.mjs`
- Test: `.github/scripts/release-guard.test.mjs`

**Interfaces:**
- Produces: `normalizeDeps(pkgJson)`, `depsChanged(basePkgJson, headPkgJson)`, `titleSatisfiesRelease(title)` — pure functions, no filesystem/git access. Consumed by Task 3's CLI wrapper in the same file.

- [ ] **Step 1: Write the failing tests**

  ```js
  // .github/scripts/release-guard.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import { normalizeDeps, depsChanged, titleSatisfiesRelease } from './release-guard.mjs';

  test('normalizeDeps merges dependencies and peerDependencies, sorted', () => {
    const pkg = { peerDependencies: { b: '2.0.0' }, dependencies: { a: '1.0.0' } };
    assert.deepEqual(Object.keys(normalizeDeps(pkg)), ['a', 'b']);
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
  ```

- [ ] **Step 2: Run tests to verify they fail**

  Run: `node --test .github/scripts/release-guard.test.mjs`
  Expected: FAIL — `release-guard.mjs` does not exist / exports undefined.

- [ ] **Step 3: Implement `.github/scripts/release-guard.mjs`'s pure functions**

  `normalizeDeps(pkgJson)`: returns a new object with `dependencies` and `peerDependencies` keys merged (peer wins on key collision — none expected in practice, but document the precedence doesn't matter since real packages never share a key between the two), keys sorted ascending, `undefined`/missing input treated as `{}`.

  `depsChanged(basePkgJson, headPkgJson)`: `JSON.stringify(normalizeDeps(basePkgJson)) !== JSON.stringify(normalizeDeps(headPkgJson))`.

  `titleSatisfiesRelease(title)`: tests `title` against `/^(feat|fix|perf)(\([^)]+\))?: /`.

  Export all three as named exports.

- [ ] **Step 4: Run tests to verify they pass**

  Run: `node --test .github/scripts/release-guard.test.mjs`
  Expected: PASS, 8/8.

- [ ] **Step 5: Commit**

  ```bash
  git add .github/scripts/release-guard.mjs .github/scripts/release-guard.test.mjs
  git commit -m "feat(ci): add release-guard dependency-diff logic"
  ```

---

### Task 3: Release-guard workflow + repo settings

**Files:**
- Modify: `.github/scripts/release-guard.mjs` (add CLI entrypoint)
- Create: `.github/workflows/release-guard.yml`

**Interfaces:**
- Consumes: `normalizeDeps`, `depsChanged`, `titleSatisfiesRelease` from Task 2.
- Produces: a workflow named `Release Guard` whose job name later gets set as a required status check in repo settings (manual GitHub UI/API step, not code).

- [ ] **Step 1: Add the CLI entrypoint to `.github/scripts/release-guard.mjs`**, guarded so Task 2's tests never execute it:

  ```js
  if (import.meta.url === `file://${process.argv[1]}`) {
    run();
  }
  ```

  `run()`: reads `BASE_SHA`, `HEAD_SHA`, `PR_TITLE` from `process.env`. Uses `execSync('git merge-base ' + BASE_SHA + ' ' + HEAD_SHA)` to get the merge-base commit. Lists `packages/*/package.json` at `HEAD_SHA` via `git ls-tree -r --name-only HEAD_SHA -- packages` filtered to paths matching `packages/*/package.json`. For each, reads the file at merge-base and at `HEAD_SHA` via `git show <ref>:<path>` (non-zero exit / empty output → treat as `{}`), JSON-parses, skips any package whose head version has `"private": true`. Collects the subset where `depsChanged(base, head)` is true. If that subset is empty, `process.exit(0)`. If non-empty, checks `titleSatisfiesRelease(PR_TITLE)` — if true, `process.exit(0)`; if false, `console.error` the list of changed packages and a suggested title (`fix(deps): ...`), then `process.exit(1)`.

- [ ] **Step 2: Create `.github/workflows/release-guard.yml`**

  ```yaml
  name: Release Guard

  on:
    pull_request:
      branches: [main]
      types: [opened, synchronize, reopened, edited]

  jobs:
    guard:
      name: guard
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
          with:
            fetch-depth: 0

        - uses: actions/setup-node@v4
          with:
            node-version: '24'

        - name: Check release-needed packages against PR title
          env:
            PR_TITLE: ${{ github.event.pull_request.title }}
            BASE_SHA: ${{ github.event.pull_request.base.sha }}
            HEAD_SHA: ${{ github.event.pull_request.head.sha }}
          run: node .github/scripts/release-guard.mjs
  ```

  The PR title reaches the script only via the `PR_TITLE` environment variable — never inline it into the `run:` string itself.

- [ ] **Step 3: Verify locally against a real diff in this repo's own history**

  Run: `BASE_SHA=$(git rev-parse HEAD~5) HEAD_SHA=$(git rev-parse HEAD) PR_TITLE="chore(deps): bump something" node .github/scripts/release-guard.mjs; echo "exit: $?"`
  Expected: if any of the last 5 commits changed a runtime dependency in `packages/*/package.json`, exit code 1 with the changed-package list printed; otherwise exit code 0. Confirm the output matches what `git log -p -5 -- 'packages/*/package.json'` actually shows changed.

- [ ] **Step 4: Commit**

  ```bash
  git add .github/scripts/release-guard.mjs .github/workflows/release-guard.yml
  git commit -m "feat(ci): add release-guard workflow"
  ```

- [ ] **Step 5: Configure repo settings (manual, not code)** — in GitHub repo settings: set squash-merge as the only allowed merge method with default squash commit message = PR title; add `guard` (the job name from Step 2) as a required status check on the `main` branch ruleset. Confirm by opening a throwaway PR with a `chore(deps):` title that changes a runtime dependency and observing the check fail and block merge, then closing it without merging.

---

### Task 4: TypeScript 5.9/6 compatibility verification

**Files:** none created or modified — this task is a verification gate for Task 5, not a code change.

**Interfaces:**
- Produces: a go/no-go confirmation that `utils`, `react-lib`, `vue-lib` (moved to TypeScript 6 on Dec 10, unpublished since) still work for a consumer pinned to TypeScript 5.9.

- [ ] **Step 1: Build all packages**

  Run: `npm run build`
  Expected: all workspaces build successfully, including `utils`, `react-lib`, `vue-lib`.

- [ ] **Step 2: Pack the three affected packages**

  Run: `npm pack --workspace=packages/utils --workspace=packages/react-lib --workspace=packages/vue-lib --pack-destination /tmp/m2s2-ts-check`
  Expected: three `.tgz` files written to `/tmp/m2s2-ts-check`.

- [ ] **Step 3: Install the tarballs in a fresh project pinned to TypeScript 5.9**

  In a scratch directory: `npm init -y && npm install --save-dev typescript@~5.9.0 @types/react @types/node && npm install /tmp/m2s2-ts-check/*.tgz` (plus whatever peer deps each package's `package.json` declares — install those explicitly if npm warns about unmet peers).

- [ ] **Step 4: Import something from each package and type-check**

  Write a throwaway `check.ts` that imports one real export from each of `@m2s2/utils`, `@m2s2/react-lib`, `@m2s2/vue-lib`. Create a `tsconfig.json` with `"skipLibCheck": false`.

  Run: `npx tsc --noEmit`
  Expected: PASS, no type errors. If it fails, stop and report the specific error — do not proceed to Task 5 until this passes, since Task 5's merge publishes these packages immediately.

---

### Task 5: Publish the backlog (`utils` README)

**Files:**
- Create: `packages/utils/README.md`

**Interfaces:** none — terminal task, triggers the existing `ci.yml` release job on merge.

- [ ] **Step 1: Confirm Task 4 passed.** Do not proceed otherwise.

- [ ] **Step 2: Create `packages/utils/README.md`** with a short description of the package and an install line (`npm install @m2s2/utils`), matching the style of another published package's README in this repo (e.g. `packages/models/README.md` if one exists — otherwise keep it to 3-5 lines: one-sentence description, install command, link to Storybook/docs if other packages' READMEs have one).

- [ ] **Step 3: Verify the file is picked up**

  Run: `npm pack --workspace=packages/utils --dry-run`
  Expected: output file list includes `README.md`.

- [ ] **Step 4: Commit**

  ```bash
  git add packages/utils/README.md
  git commit -m "fix(utils): add package readme"
  ```

- [ ] **Step 5: After merge to `main`, verify the release**

  Check the "Release all packages" GitHub Actions run succeeded and its Release step lists exactly these new versions:

  | Package | Before | After |
  |---|---|---|
  | `@m2s2/utils` | 1.2.3 | 1.2.4 |
  | `@m2s2/ng-lib` | 3.0.0 | 3.0.1 |
  | `@m2s2/react-lib` | 2.12.0 | 2.12.1 |
  | `@m2s2/vue-lib` | 2.12.0 | 2.12.1 |
  | `@m2s2/models` | 2.7.0 | unchanged |
  | `@m2s2/tokens` | 2.5.0 | unchanged |

  Run: `npm view @m2s2/utils version`
  Expected: `1.2.4`. Also spot-check `npm view @m2s2/ng-lib version` → `3.0.1`.
