# Release branch policy

## Naming and ownership

- Prepare releases on a same-repository `pre-release/x.y.z` branch (no leading `v`) and open a PR into `main`.
- Published release branches use `release/x.y.z`; corresponding annotated tags use `vX.Y.Z`.
- The remote branch inventory includes `release/0.7.0`, `release/0.8.0`, `release/0.8.1`, `release/0.8.2`, `release/0.9.0`, `release/0.9.1`, `release/1.0.0`, and `release/1.1.0`, plus legacy `release/v0.6.0` and `release/v0.6.1`. Tags include `v0.5.0` through the published versions ending at `v1.1.0`; there is no corresponding remote branch for `v0.5.0` in this inventory. Preserve existing names.
- [Release notes](release-notes/releases.json) index versioned Markdown notes; [release history](releases/index.html) is the generated public-facing HTML. Neither creates Git refs.

## Cutting a release

1. A maintainer prepares the version, notes (`docs/release-notes/vX.Y.Z.md` and `releases.json`), and regenerated docs on a new `pre-release/x.y.z` branch based on `main`. The package version must exactly match the branch version.
2. Run `pnpm release:check` (notes validation and docs freshness) and `pnpm release:dry-run-data` before opening the PR. The [pre-release check](../.github/workflows/pre-release-check.yml) additionally runs tests, lint, formatting, typechecking, and the data dry run.
3. Before merging the pre-release PR, verify that the credential stored in `RELEASE_BOT_PAT` is active, has Contents write access to this repository, and will remain valid through the release cut. See [Release automation credential](#release-automation-credential).
4. Merge the approved same-repository PR into `main` after checks pass. [Pre-release](../.github/workflows/pre-release.yml) runs on a merged PR's closed event, validates the version, checks both refs are absent, and creates `release/x.y.z` and an annotated `vX.Y.Z` tag at the PR's merge commit. It pushes the branch first, then the tag. Do not create the branch or tag manually as part of the normal release process.
5. The tag push triggers [Release](../.github/workflows/release.yml), which validates and builds the data, publishes GitHub release assets and explorer metadata, and dispatches [Docs Site](../.github/workflows/docs-site.yml) on `main` with the release tag. Docs Site deploys Pages and does not push release branches. [Release Explorer Links](../.github/workflows/release-explorer-links.yml) can backfill release assets and dispatch docs without modifying release refs.

## Release automation credential

[Pre-release](../.github/workflows/pre-release.yml) uses the repository Actions secret `RELEASE_BOT_PAT` to push `release/x.y.z` and the annotated `vX.Y.Z` tag. A push authenticated with the built-in `GITHUB_TOKEN` would suppress the downstream Release workflow. Use a fine-grained PAT or GitHub App installation token with **Contents: Read and write** on `dills122/footy-data-kit`. Pre-release declares `contents: write` and disables checkout credential persistence. The push uses the token owner's identity even though the Git author is `github-actions[bot]`.

For a PAT, the owner can check its expiration date and repository permissions in GitHub under **Settings → Developer settings → Personal access tokens → Fine-grained tokens**. For an App installation token, check the `expires_at` returned when it was issued. These tokens expire after one hour. The repository secret shows its last update date and retains the stored value until replaced.

An expired or revoked token can pass the workflow's nonempty-secret check. For `v1.2.0` on 2026-12-01, the Pre-release job `cut-release` failed at `git push` with `remote: Invalid username or token. Password authentication is not supported for Git operations.` The secret had last been updated on 2026-03-14.

Release uses the built-in `GITHUB_TOKEN` with job-level contents write for publishing and actions write for dispatch. Docs Site uses contents read, pages write and id-token write. No package script creates or updates a release branch. Use a new version for corrections. Historical refs alone do not establish who pushed them.

### Rotation and recovery

1. Create a replacement fine-grained PAT with the repository access above, or mint a fresh installation token immediately before the cut.
2. Run `gh secret set RELEASE_BOT_PAT --repo dills122/footy-data-kit` and enter the token at the hidden prompt.
3. If the cut failed and neither remote ref exists, rerun the failed Pre-release job with `gh run rerun <id> --failed`, using the failed run's ID. Confirm the tag push starts Release.

For manual recovery, obtain the merged pre-release PR's merge commit SHA and inspect both remote refs. Using maintainer credentials, push the missing branch with `git push origin <merge-sha>:refs/heads/release/x.y.z`, then create the missing annotated tag with `git tag -a vX.Y.Z <merge-sha> -m "Release vX.Y.Z"` and push it with `git push origin refs/tags/vX.Y.Z`. Substitute the actual version and SHA. If a ref already exists, verify it resolves to the merge commit before continuing. Stop on a mismatch and preserve existing refs. The tag push triggers Release.

## Existing protection (read-only inspection, 2026-11-28)

- Ruleset `main` (ID `8805580`) is active on the default branch, with deletion and force-push restrictions, signed commits, required build checks, PR requirements and Copilot review configuration.
- The classic branch protection endpoint for `main` returned HTTP 404 ("Branch not protected"); the active ruleset is separate.
- Ruleset `release` (ID `13758321`) is disabled. It targets `refs/heads/release/**/*` and `refs/heads/releases/**/*`, restricts creation, updates, deletions and force pushes, requires signatures, and grants repository administrators an always bypass. Effective rules for `release/1.1.0` returned an empty array.

## Proposed protection

[The ruleset JSON](../.github/rulesets/release-branches.json) replaces the disabled release ruleset with an active branch ruleset. Its `refs/heads/release/*` pattern matches every observed release branch, including legacy names. GitHub's pathname matching means the wildcard does not span slashes; nested branch names are not part of the release convention. It excludes pre-release branches, main, tags and other branches.

| Operation on matching branches                    | Expected result |
| ------------------------------------------------- | --------------- |
| Create with existing push permission              | Allowed         |
| Fast-forward update with existing push permission | Allowed         |
| Delete                                            | Blocked         |
| Rewrite history (non-fast-forward)                | Blocked         |

There are intentionally no bypass actors. Creation and update restrictions are omitted, so the release token needs no ruleset bypass for branch creation or normal fast-forward pushes. An always bypass for GitHub Actions or repository administrators would also permit deletion and history rewrites, undermining the policy. Ordinary developers with existing write access can technically create or fast-forward release branches too; the normal creation process remains workflow-owned by convention, not by an access restriction. If exclusive bot writes are desired later, use a separate creation/update ruleset with the verified token principal as its narrowly scoped bypass, keeping deletion and non-fast-forward protection independent.

The proposed ruleset does not change token permissions or add signature requirements. The secret's actual principal and granted permissions cannot be established from workflow YAML alone; verify that the current release credential remains valid before the next release. Do not simply enable the old ruleset unchanged: its creation/update restrictions and signature requirement may reject the workflow's ordinary push.

## Activation (maintainer only, after explicit approval)

This file is a proposed API request body, not automatically deployed configuration. Merging it does not activate the protection. Before applying, re-read the existing rule and confirm its ID, disabled state and contents match the snapshot above; retain its response for rollback reference. Review any newly introduced rulesets or branch protection.

```sh
gh api repos/dills122/footy-data-kit/rulesets
gh api repos/dills122/footy-data-kit/rulesets/13758321
gh api repos/dills122/footy-data-kit/branches/main/protection
```

After approval, an administrator with repository administration write permission can run this command from the repository root to **replace and activate** the existing disabled ruleset (not create a duplicate):

```sh
gh api --method PUT repos/dills122/footy-data-kit/rulesets/13758321 \
  --input .github/rulesets/release-branches.json
```

Confirm enforcement, scope and effective rules using read-only requests:

```sh
gh api repos/dills122/footy-data-kit/rulesets/13758321
gh api repos/dills122/footy-data-kit/rules/branches/release%2F1.1.0
gh api repos/dills122/footy-data-kit/rules/branches/release%2Fv0.6.0
```

Both release branches should report deletion and non-fast-forward restrictions. Observe the next scheduled release's pre-release and Release jobs to verify end-to-end compatibility; do not test deletion or force pushes against real release branches. If creation fails, investigate the effective rules and authenticated actor before changing protection. Any emergency policy change requires maintainer approval; administrators should not be granted a standing bypass merely to enable normal release creation.

References: [GitHub ruleset API](https://docs.github.com/en/rest/repos/rules#update-a-repository-ruleset), [available rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets), and [ruleset targeting](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository).

### Writing release notes

Keep the Summary and Data Changes sections to roughly one screen (250 words
total). Use v1.2.0 as the template. Include breaking changes, compatibility,
parser and verification highlights, or known limitations when relevant. Keep
test counts, coverage reports and PR histories in development documentation.
The release workflow refreshes the “Season comparison” line from the previous
release asset, falling back to the same tag's committed dataset.
