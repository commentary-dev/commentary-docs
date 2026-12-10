# Regenerate the published CLI reference

`capture-cli-help.mjs` rebuilds the authored CLI reference pages, their
`release-content.json` entries, and the CLI row in `migration-ledger.csv` from
the installed binary in an explicitly supplied npm package directory. It does
not contact npm, install dependencies, authenticate, or run write commands. The
capture invokes only recursively discovered `--help` paths after checking the
package identity and executable hash.

## Reproduce the current release capture

The checked-in snapshot is pinned to:

- Package: `@commentary-dev/cli@0.6.0`
- App baseline: `f731ef4ae0e4fb5cdf3b622869879640d4b1c773`
- npm tarball SHA-256: `466be346baf20b3d6bcbd9aabc46814e978ed5d71489493048f2751f9b48e4f1`
- Packaged `dist/index.js` SHA-256: `c0bb2c851b56c01130b133baadb7ad6d34c909dafaa9c03256a395b4e3d4718b`
- Capture date: `2026-12-10`

The published package covers guided Reviews, Expectations & evidence, the dedicated Review responder, scoped Conversations, Decision cases, and Knowledge. Its executable and recursive help are captured from the exact registry tarball.

From the commentary repository root, retrieve and unpack the exact package:

```powershell
New-Item -ItemType Directory -Force .data\cli-release-audit | Out-Null
npm pack @commentary-dev/cli@0.6.0 --pack-destination .data\cli-release-audit
tar -xzf .data\cli-release-audit\commentary-dev-cli-0.6.0.tgz -C .data\cli-release-audit
npm install --prefix .data\cli-release-audit\package --omit=dev --ignore-scripts --no-audit --no-fund
```

Run the generator from the docs site root. Its default output root is the site
root that contains `release-content.json` and `migration-ledger.csv`:

```powershell
Push-Location C:\code\commentary-docs
node docs\scripts\capture-cli-help.mjs `
  --package-dir C:\code\commentary\.data\cli-release-audit\package `
  --tarball C:\code\commentary\.data\cli-release-audit\commentary-dev-cli-0.6.0.tgz
Pop-Location
```

The generator stops before writing if any release receipt, package identity,
baseline, output inventory, or command-family mapping does not match. It writes
the CLI reference pages and updates their inventory and source migration map
only after the full help tree has been captured.

## Updating to a later release

Do not change the pinned hashes just to make a new tarball pass. First verify
the package version and tarball from the intended npm release, confirm the
executable hash inside that tarball, and verify the application production
baseline that the docs release will describe. Then update the four constants
for package version, tarball hash, executable hash, and app baseline in the
generator, plus the capture date. Update this README’s receipts at the same
time. Re-run the generator with both the unpacked package directory and the
tarball, review the changed command snapshots and manifest, then run the docs
site build and link checks.
