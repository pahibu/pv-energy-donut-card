# Release versioning

- Use semantic versions: patch for fixes/maintenance, minor for backward-compatible
  features, major for breaking configuration or behavior changes.
- `package.json` is the version source. Keep `package-lock.json`'s top-level
  version and `packages[""].version` identical. Dependency versions are independent.
- Before a release, run `npm version <version> --no-git-tag-version`, for example
  `npm version 1.2.0-rc.1 --no-git-tag-version` for a preview or
  `npm version 1.2.0 --no-git-tag-version` for its stable release.
- Run `npm run check:version -- --tag v<version>`, lint, tests and build. Commit
  both package files and any updated production bundle before creating the tag.
- Create the GitHub release from that commit with the exact tag `v<version>`.
  Mark release candidates as pre-releases. The release workflow checks all three
  version declarations against the tag before installing dependencies or uploading
  the bundle. This check runs after publication; it blocks the asset pipeline,
  not creation of the GitHub release itself.
- Never move, rewrite, or delete existing published tags/releases to repair old
  metadata. Fix the version in the next release commit. Normal development can
  retain the latest release version until the next release is prepared.

## Git Commit Guidelines

- Use short English imperative titles, following recent commits: `Fix ...`,
  `Add ...`, `Update ...`. Lead with the main change; Conventional Commit prefixes
  are not required. Let GitHub append the PR number when merging.
- Describe what changes and why. Add only details needed to review the change.
  Do not repeat the title or report unit tests, visual tests, builds, or other
  results already visible in GitHub Actions. Green CI is a merge prerequisite.
- Mention manual/live checks only when they add information beyond CI, especially
  outstanding checks. Link the issue once; use `Closes #...` only when it is fully
  addressed.
- Preserve the configured Git author identity.
- Do not add AI assistants as commit authors or co-authors.
- Do not add AI-related `Co-authored-by` trailers.
- Do not modify the Git author or committer configuration.

## Development Guidelines

- Follow [docs/development.md](docs/development.md) for language conventions,
  development commands, and validation requirements.
- Keep task-specific review notes local. Do not commit them or link to them from
  permanent repository documentation.
- Before visual changes, generate local golden images from the unchanged bundle.
  Compare the updated bundle against those local references, then restore the
  committed golden images. For expected visual changes, use only reviewed GitHub
  CI artifact screenshots to update committed references.
- When finishing a task, report the changes and validation results. Explicitly
  identify any outstanding live or manual tests; do not describe them as passed.

## Issues and Release Notes

- Use the bug, feature, or maintenance template when it helps; free-form issues
  remain available. Request only information needed to understand or reproduce
  the problem. Never include tokens, credentials, or private entity data.
- Reuse `bug`, `enhancement`, `dependencies`, and `documentation` labels on PRs
  where applicable. These group generated release notes; unlabeled PRs remain
  included under Other changes. No custom issue types or mandatory labels are
  needed for this repository.
- Generate release notes in GitHub and edit them into concise user-facing text
  before publication. Group dependency updates instead of repeating every bump.
