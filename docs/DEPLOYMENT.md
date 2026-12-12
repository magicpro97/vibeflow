---
title: Deployment
description: How to deploy VibeFlow to git and npm — versioning, tarball verification, and publishing steps.
category: how-to
last_updated: 2026-08-27
---

# VibeFlow — Deploy Plan (git + npm)

Treat package contents, size, version, tests, and coverage as live release evidence, not
constants in this document. Before each publish, run `npm pack --dry-run` and inspect the
current `package.json` `files` allow-list. The tarball must include the built CLI, README,
license, docs, and declared runtime assets, and must exclude `src/`, `test/`, `.vibeflow/`,
`.env`, and secrets.
- `bin: { vf: ./dist/cli.js }`, `prepublishOnly: bun run build`, `publishConfig.access: public`,
  `engines.node >=18`, MIT license, `repository`/`homepage`/`bugs` fields present.
- Record the exact fresh `bun run check` and `bun run coverage:check` outputs. Do not claim a
  test count or coverage percentage from an older release.

## ⚠️ MUST CONFIRM before publishing
1. **Repository URL** — I set `repository.url` to `git+https://github.com/magicpro97/vibeflow.git`
   (and matching `homepage`/`bugs`) as a placeholder. **Confirm the real GitHub owner/repo** and
   correct these three fields before publish, or the npm page links will 404.
2. **npm scope `@vibeflow`** — publishing `@magicpro97/vibeflow` requires that the `@vibeflow` org/scope
   exists on npm and you're a member, OR rename to an unscoped/owned name. Confirm you own the
   scope (`npm org ls vibeflow` / check npmjs.com). `publishConfig.access:"public"` is already set
   for a scoped public publish.
3. **Version** — use the current `package.json` version and release-please state; never copy a
   historical version from this guide into a tag or smoke command.

## Git deploy (do first)
1. **Create the GitHub repo** (manual or `gh repo create <owner>/vibeflow --public --source=. --remote=origin`).
   The user must run `gh auth login` / `gh repo create` themselves (interactive auth) — suggest
   typing `! gh repo create ...` in the session so output lands here.
2. **Add remote** (if not via `gh`): `git remote add origin git@github.com:<owner>/vibeflow.git`.
3. **Push** — current branch is `main`, history is clean (8 logical commits, the throwaway "wip
   checkpoint" was already rewritten into feat/test/docs/chore commits). Push with upstream:
   `git push -u origin main`. (No force — nothing is published yet.)
4. **Tag the release**: `git tag vX.Y.Z && git push origin vX.Y.Z`.
5. Optional: a GitHub Actions CI running `bun install && bun run check` on push/PR (the repo already
   has a `.githooks/pre-commit` gate locally; CI mirrors it). Defer unless wanted.

## npm deploy (after git)
1. **Auth**: `npm login` (or `npm whoami` to confirm) — user runs this (interactive). For CI,
   `.github/workflows/release.yml` publishes through npm trusted publishing (OIDC), so no
   `NPM_TOKEN` secret is needed. The package's Trusted Publisher on npmjs.com must name
   GitHub Actions, user `magicpro97`, repo `vibeflow`, workflow `release.yml`.
2. **Dry-run once more**: `npm publish --dry-run` — inspect the current size and contents.
3. **Build is automatic**: `prepublishOnly` runs `bun run build` → `dist/cli.js`. Ensure `dist/` is
   NOT gitignored away from the publish (it's in `files`; npm builds it fresh via prepublishOnly,
   so a missing committed `dist/` is fine).
4. **Publish**: `npm publish` (scope access already public). 
5. **Smoke-test the published bin**: in a throwaway dir, `npx @magicpro97/vibeflow@<version> doctor` →
   should print the environment check. Also `npx @magicpro97/vibeflow doctor --probe` if engines installed.

## Pre-publish checklist (gate — all must hold)
- [ ] `repository`/`homepage`/`bugs` URLs corrected to the real repo (item ⚠️1).
- [ ] `@vibeflow` npm scope owned/confirmed (item ⚠️2), or package renamed.
- [ ] Fresh `bun run check` and `bun run coverage:check` outputs are recorded without rounding or stale percentages.
- [ ] Fresh `npm pack --dry-run` shows no src/test/secret files.
- [ ] `git push -u origin main` succeeded + `vX.Y.Z` tag pushed.
- [ ] `LICENSE` present (true) and README install line matches the final package name.

## Verification (post-deploy)
- `npx @magicpro97/vibeflow@<version> doctor` exits 0 and prints the tool check.
- The GitHub repo shows the 8-commit history; the npm page renders README + the docs links resolve.
- `git clone <repo> && cd vibeflow && bun install && bun run check` reproduces green from a fresh
  clone (proves the repo is self-contained, zero-runtime-deps).

## Windows CI

Cross-platform support is enforced in three layers:

```text
1. .gitattributes          # forces LF for every source file (`* text=auto eol=lf`)
2. biome.json              # formatter.lineEnding = "lf" — formatter normalises newlines
3. hook scripts            # risk classification + path joins use path.sep, never `/` or `\`
```

The workflow also defines a real `windows-latest` PID, Job Object, release, and orphan smoke
job. Accept live Windows evidence only when that exact-SHA job passes for the release commit;
a local macOS/Linux result does not prove the Windows path.

The `.gitattributes` file pins line endings so Windows checkouts + autocrlf
cannot rewrite `*.ts` / `*.js` / `*.json` source. Biome's `lineEnding: "lf"`
formatter is the second line of defence — any file that slips through is
normalised on `bun run format`. Hook scripts and risk classification
(`src/agents/role-templates.ts`, the `vf hook` runner) compose paths with
`path.sep` and split with `path.split` / `path.relative`, so glob/scope rules
behave identically on `win32` and `posix`.

## Notes
- **Never auto-publish**: git push + npm publish are out-of-this-tool actions with external blast
  radius — they require explicit user go-ahead and interactive auth (gh/npm login). This plan
  prepares everything; the user triggers the two publish commands.
- The `.vibeflow/` runtime dir, `.kiro/`-tool config, and the tool-generated `AGENTS.md`/`.claude/`
  are gitignored or intentionally committed per earlier decisions — none leak into the npm tarball.

---

**Related:** [Master Spec](./MASTER_SPEC.md) · [Self-Hosted Runner](./SELF_HOSTED_RUNNER.md)
[Edit this page on GitHub](https://github.com/magicpro97/vibeflow/edit/main/docs/DEPLOYMENT.md)

## Branch protection

Required checks (Settings > Branches > main), after rollout of the review-thread gate: `check`, `review-thread-gate`. Required checks appear after the first PR is opened against `main`. The `review-thread-gate` check name is exactly `review-thread-gate`.

The workflow jobs `skill-validation`, `skill-security`, and `domain-integrity` are available but are **not** currently required; configuring them as required checks is outside the scope of the review-thread gate (#749).

### Review-thread gate

`.github/workflows/review-thread-gate.yml` blocks a merge while any review thread on the current PR head is unresolved.

- It runs with the least privilege: job `permissions: pull-requests: read`, top-level `permissions: {}`. It never checks out the PR, never executes PR code, and does not use `pull_request_target`.
- Automatic reruns happen on `pull_request` (opened/synchronize/reopened/ready_for_review), `pull_request_review` (submitted/edited/dismissed), and `pull_request_review_comment` (created/edited/deleted) events.
- GitHub does not emit an Actions event when a review thread is resolved. After resolving the last thread, rerun the latest failed `review-thread-gate` run; the rerun queries live thread state and passes.
- An old success cannot satisfy a new head: a push (`synchronize`) creates a new run, and the job validates the live `headRefOid` against the event `pull_request.head.sha`, failing on a stale queued event after a force-push.
