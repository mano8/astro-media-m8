# Changelog

All notable changes to `@mano8/astro-media-m8` are documented here.

This project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
The major version tracks the supported `media-service-m8` **service-version
line**, not just this package's own surface: a backend repoint is always a
major. Note that this is the *service* version, not the contract version — the
compatibility helper admits several contracts (`1.0` and `1.1`) against one
service line, so the contract can move without moving the major.

## [Unreleased]

### Security

- **Dev-dependency advisories (`npm audit --audit-level=high`).**
  - `domutils` 3.2.2 carried five high advisories (GHSA-42h4-gpjh-8xhf and
    others), reached through `astro` → `svgo` 4.1.0 → `css-select` 6. The
    fix (`domutils` 4.1.0 or later) needs `css-select` 7, and no `svgo`
    release takes it yet. An `overrides` entry, `"domutils": "^4.1.0"`,
    moves it to 4.2.0, in the same way as the existing `css-what`
    override. svgo's selector plugins (`inlineStyles`,
    `removeAttributesBySelector`) were checked working on the new tree.
  - A lockfile-only `npm audit fix` moves `parse5` 8.0.1 → 8.1.1
    (GHSA-wp8c-jm64-5g84, under `jsdom`), `js-yaml` 4.3.2 → 4.4.1 and
    `minimatch` 11.0.10 → 11.0.33.

  All are development dependencies: the published package and its peer
  range are unchanged.

## [2.4.0] - 2026-12-17 · media-service 4.x admitted (additive)

**Minor.** Tracks `media-service-m8` `4.0.0` and `@mano8/astro-auth-m8`
`2.8.0`. The supported backend contract stays `media-service-m8@1.1`; the
service range widens to `>=2.0.0 <5.0.0`.

### Changed

- **`MEDIA_SERVICE_M8_MAX_SERVICE_VERSION_EXCLUSIVE` `"4.0.0"` → `"5.0.0"`**,
  so `MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE` and `package.json`
  `mediaServiceM8.serviceVersionRange` read `>=2.0.0 <5.0.0`.
  `media-service-m8` `4.0.0` is a major for its operators (packaged
  migrations, MySQL refused, `name:port` entries in
  `MEDIA_WEBHOOK_ALLOWED_INTERNAL_HOSTS`, debugpy refused in production). It
  changes no route, request or response, and its `CONTRACT_VERSION` stays
  `1.1`. Admitting it is therefore additive, a minor here, as the 3.x
  widening was in `2.1.0`. Until this release the gate called a `4.0.0`
  service incompatible (`media-service-m8` 4.0.0 upgrade note, item 7).
  `MEDIA_SERVICE_M8_MIN_SERVICE_VERSION` and the contract constants stay.
- **Tested service version `3.0.6` → `4.0.0`**
  (`MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION`, `package.json`
  `testedServiceVersion`, README). `4.0.0` was published on 2026-12-16 and
  read back from Docker Hub (tag `v4.0.0`, in-image `__version__` `4.0.0`).
- **`@mano8/astro-auth-m8` `^2.7.5` → `^2.8.0`** (peer and dev dependency),
  the published release that tracks `fa-auth-m8` 2.5.2 and isolates
  identities across sign-in, sign-out and other tabs (npm `latest` `2.8.0`,
  read back 2026-12-17, provenance attached). The lock moves that one
  package. README floor follows.

### Security

- **`css-what` `7.0.0` → `8.1.0`** through an npm `overrides` entry
  (`"css-what": "^8.1.0"`). It closes
  [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4),
  [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) and
  [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)
  (moderate: raw CSS delimiters re-emitted in selectors, and deeply nested
  selectors exhausting the call stack), which reached the tree through
  `astro` → `svgo` → `css-select`. `svgo` `4.1.0`, its latest release, still
  asks for `^7.0.0`, so only an override reaches the fix. `8.x` exports the
  same `parse`, `stringify`, `isTraversal` and types as `7.0.0`'s ESM build
  and drops only the CommonJS build, which `svgo` and `css-select` never load.
  `npm audit` now reports no vulnerability. The override shapes this
  repository's own installs only: npm ignores a dependency's `overrides`, so
  a host is unaffected.

## [2.3.5] - 2026-12-07 · tracks media-service 3.0.6

**Patch.** Tracks `media-service-m8` `3.0.6` and `@mano8/astro-auth-m8`
`2.7.5`. The supported backend contract stays `media-service-m8@1.1` (service range `>=2.0.0 <4.0.0`).

### Changed

- **Tested service version `3.0.5` → `3.0.6`**
  (`MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION`, `package.json`
  `testedServiceVersion`, README). `media-service-m8` 3.0.6 is the
  `fa-auth-m8` 2.4.0 cascade: only its compose stacks and `__version__` move,
  and `CONTRACT_VERSION` stays `1.1`, so the MIN, MAX and contract constants
  stay. 3.0.6 was published and read back from Docker Hub on 2026-12-07
  (in-container `__version__` `3.0.6`).
- **`@mano8/astro-auth-m8` `^2.7.4` → `^2.7.5`** (peer and dev dependency),
  the published release that tracks `fa-auth-m8` 2.4.0 (npm `latest` `2.7.5`,
  read back 2026-12-07). README floor follows.

## [2.3.4] - 2026-12-06 · tracks media-service 3.0.5

**Patch.** Tracks `media-service-m8` `3.0.5` and `@mano8/astro-auth-m8`
`2.7.4`. The supported backend contract stays `media-service-m8@1.1`
(service range `>=2.0.0 <4.0.0`).

### Changed

- **Tested service version `3.0.4` → `3.0.5`**
  (`MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION`, `package.json`
  `testedServiceVersion`, README). `media-service-m8` 3.0.5 moves to
  `fastapi-m8` 4.7.0 / `auth-sdk-m8` 3.3.0 and pins `fa-auth-m8` 2.3.0 in its
  stacks; only `__version__` changes in its package, and `CONTRACT_VERSION`
  stays `1.1`, so the MIN, MAX and contract constants stay. 3.0.5 was
  published and read back from Docker Hub on 2026-12-06 (in-container
  `__version__` `3.0.5`).
- **`@mano8/astro-auth-m8` `^2.7.3` → `^2.7.4`** (peer and dev dependency),
  the published release that tracks `fa-auth-m8` 2.3.0 (npm `latest`
  `2.7.4`, provenance attached, read back 2026-12-06). README floor follows.

## [2.3.3] - 2026-12-06 · tracks media-service 3.0.4

**Patch.** Tracks `media-service-m8` `3.0.4`, `@mano8/astro-ui-m8` `1.5.4`
and `@mano8/astro-auth-m8` `2.7.3`, and clears the dependency advisories. The
supported backend contract stays `media-service-m8@1.1` (service range
`>=2.0.0 <4.0.0`).

### Changed

- **Tested service version `3.0.2` → `3.0.4`**
  (`MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION`, `package.json`
  `testedServiceVersion`, README). `media-service-m8` 3.0.3 and 3.0.4 change
  dependencies only (`fastapi-m8` 4.6.1 / 4.6.2, `auth-sdk-m8` 3.2.2 / 3.2.3,
  lock CVE fixes); `CONTRACT_VERSION` stays `1.1`, so the MIN, MAX and
  contract constants stay. 3.0.4 was published and read back from Docker Hub
  on 2026-12-06 (in-container `__version__` `3.0.4`).
- **`@mano8/astro-ui-m8` `^1.5.3` → `^1.5.4` and `@mano8/astro-auth-m8`
  `^2.7.2` → `^2.7.3`** (peer and dev dependency), the published releases
  that clear their own advisories and move to the Node 26 baseline (npm
  `latest` `1.5.4` and `2.7.3`, read back 2026-12-06). Floors only rise to
  published releases; no export changes.
  `README.md` names both floors.

### Security

- **`npm audit` clean.** The lock carried 20 advisories (1 critical, 6 high),
  so `npm audit --audit-level=high` failed. `npm audit fix` (no `--force`)
  moves them inside the existing ranges, lock only: among others `astro`
  7.4.14, `vite` 8.4.1, `undici` 8.14.1, `source-map-js` 1.3.0, and `vitest`
  4.1.12 with `@vitest/coverage-v8` 4.1.12 (the pair pin each other exactly).
  This includes and supersedes Dependabot #22, #23, #24 and #25.

### Fixed

- **The dependency compatibility gate runs `npm ls` without a shell.**
  Outside `npm run`, `scripts/verify-dependency-compat.mjs` spawned `npm`
  through a shell to find `npm.cmd` on Windows, which Codacy's Semgrep
  (`spawn-shell-true`) flags. It now runs the npm that is running it, or the
  npm bundled beside this Node, through `process.execPath`.
  `tests/dependency-compat.test.ts` covers that path by running the gate
  with `npm_execpath` removed. Neither file is in the published tarball.
  Byte-identical across the fleet's npm repositories.

### CI

- **Node 26.14.0 (Active LTS) is the baseline.** `astro` 7.4.6 and later
  (the advisory fix) require Node `>=22.23.4`, above the old `22.13.0`. The
  Quality, Security and coverage jobs and the npm publish run on 26.14.0;
  the test matrix is `22.23.4` (Astro's floor), `24.x` and `26.14.0`.

## [2.3.2] - 2026-09-27 · tracks media-service 3.0.2

**Patch.** Admits `@astrojs/react` 7 and Starlight 0.42 as peers, tracks
the published `@mano8/astro-ui-m8` `1.5.3` and `@mano8/astro-auth-m8`
`2.7.2`, and adds the fleet's dependency compatibility gate. Peer ranges only
widen, with both old lines still accepted, and the floors that rise are to
published releases. The contract stays `media-service-m8@1.1`, range
`>=2.0.0 <4.0.0`, and the tested service version stays `3.0.2`.

### Added

- **A tree that breaks a declared range fails the build.**
  `scripts/verify-dependency-compat.mjs` (`npm run verify:dependency-compat`)
  and `tests/dependency-compat.test.ts`, byte-identical across the fleet's
  six npm repositories and first shipped in `@mano8/astro-ui-m8` `1.5.3`.
  The gate reads `npm ls --all --json --long` with peer edges forced on. It
  names every installed package outside a range declared on it, and every
  missing required dependency or peer that a required edge reaches. CI runs
  it after `npm ci`.
- **`.npmrc` with `legacy-peer-deps=true`**, byte-identical fleet-wide. The
  four `npm ci --legacy-peer-deps` steps in `CI.yaml` and `npm-publish.yml`
  become plain `npm ci`: the setting now lives in one place, local installs
  and Dependabot included, and the gate above enforces the ranges it no
  longer checks.

### Changed

- **Peers `@astrojs/react` `^6.0.1` → `^6.0.1 || ^7.0.0` and
  `@astrojs/starlight` `^0.41.3` → `^0.41.3 || ^0.42.0`**, matching
  `@mano8/astro-auth-m8` `2.7.2`. `src/` imports neither package. Starlight
  0.42 is the line built for `astro` 7.3, whose optional
  `@astrojs/markdown-remark` `^7.3.0` peer Starlight 0.41 cannot meet.
- `@mano8/astro-ui-m8` floor `^1.5.2` → `^1.5.3` (`dependencies`) and
  `@mano8/astro-auth-m8` `^2.7.1` → `^2.7.2` (`peerDependencies` and
  `devDependencies`, still equal), the newest published releases, each read
  back as npm `latest`. The README states the new floors.
- Dev dependencies test the new lines, matching `fa-ui-m8`: `@astrojs/react`
  `^7.0.0`, `@astrojs/starlight` `^0.42.4`, `astro` `^7.3.4`, `react` /
  `react-dom` / `@types/react` `^19.3.0`, `@typescript-eslint/*` `^8.70.1`,
  `globals` `^17.12.0`. `@types/react-dom` `^19.3.0` is now declared: it is
  a required peer of `@astrojs/react` that npm no longer installs on its own.

## [2.3.1] - 2026-09-26 · tracks media-service 3.0.2

**Patch.** Tracks the published `@mano8/astro-ui-m8` `1.5.2` and
`@mano8/astro-auth-m8` `2.7.1` (`B39-astro-ui-changelog-release`, finding
`G38`). The only shipped change is `package.json`'s floors, with the README
that states them. The contract stays `media-service-m8@1.1`, range
`>=2.0.0 <4.0.0`, and the tested service version stays `3.0.2`.

### Added

- **A lock that does not pin every package fails the build**
  (`B34-npm-lock-integrity-guard`, finding `G34`(b)).
  `scripts/verify-lock-integrity.mjs` (`npm run verify:lock-integrity`)
  refuses a `package-lock.json` below `lockfileVersion` 3, or one with any
  entry that lacks `integrity` or `resolved`, carries a non-`sha512` hash,
  resolves outside `https://registry.npmjs.org/`, or is a link or `file:`
  source, and names every offending key. `npm ci` installs an entry with no
  `integrity` without checking a hash and says nothing, which is how `G33`
  went unseen. CI runs it before `npm ci` in every job that installs.
  `tests/lock-integrity.test.ts` proves each refusal against a fixture lock
  and asserts this repository's own lock passes. The script is
  dependency-free and byte-identical in the fleet's six npm repositories.
  This lock already passed; the fixtures prove the red path. Only
  `package.json`'s `scripts` gains an entry, so no release is owed.

### Changed

- `@mano8/astro-ui-m8` floor `^1.5.1` → `^1.5.2` (`dependencies`) and
  `@mano8/astro-auth-m8` `^2.7.0` → `^2.7.1` (`peerDependencies` and
  `devDependencies`, still equal), the newest published releases (§0.5's
  explicit-pin rule). The lock moves those two entries, each with its
  registry `resolved` and `sha512` `integrity`. The README states the new
  floors.

### Security

- **The publish job verifies the lock before it installs**
  (`B37-publish-lock-guard`, finding `G36`). `B34` guarded every `CI.yaml`
  job but not the one that holds `id-token: write` and builds the tarball,
  and the environment's `tag:v*` rule matches a tag by name, not by where it
  points. `npm-publish.yml` now runs `npm run verify:lock-integrity` before
  `npm ci`, and `tests/publish-workflow.test.ts` holds the order.

## [2.3.0] - 2026-09-26 · tracks media-service 3.0.2

**Minor bump.** Tracks the published `media-service-m8` `3.0.2` patch release
(`B31-plugin-tracking-tail`, finding `G32`). The supported contract stays
`media-service-m8@1.1`, range `>=2.0.0 <4.0.0` — no contract repoint, so this
is not a major; a minor rather than a patch on the same reasoning as `2.2.0`
(an exported compatibility constant changes value).

### Changed

- `MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION` and `package.json`'s
  `mediaServiceM8.testedServiceVersion` move `3.0.1` → `3.0.2`. Read from
  `v3.0.1` to `v3.0.2` on the service, nothing this plugin models moved:
  `3.0.2` is the fleet's Debian patch layer, a UTC PostgreSQL session clock,
  and typing fixes — the upload reject `reason` is hoisted into a named
  `UploadRejectReason` alias carrying the same five values. Dashboard activity
  bounds now always carry a UTC offset; this package types them as strings,
  so both forms parse.
- `README.md` names `3.0.2` as the tested service version.
- Raised the `@mano8/astro-auth-m8` floor from `^2.6.0` to `^2.7.0` in both
  `peerDependencies` and `devDependencies` (`B31-plugin-tracking-tail` leg 2).
  `2.7.0` is the auth tracking release for `fa-auth-m8` `2.2.3`, published
  before this one, and `package-lock.json` resolves its tarball. `README.md`
  names the new peer floor, and corrects the `@mano8/astro-ui-m8` floor it
  quoted (`^1.5.0`) to the declared `^1.5.1`.

### Unchanged, deliberately

- `MEDIA_SERVICE_M8_MIN_SERVICE_VERSION` stays `2.0.0` and
  `MEDIA_SERVICE_M8_MAX_SERVICE_VERSION_EXCLUSIVE` stays `4.0.0`, and the
  contract stays `1.1`: the range already admits `3.0.2`, and no served shape
  changed.

### Security

- **npm is reached only from a published release**
  (`B30-pre-publish-hardening` leg 5, finding `G25`). `npm-publish.yml` ran
  `npm publish` on any `workflow_dispatch`, from any branch, into an `npm`
  environment with no protection. A dispatch now
  runs `npm publish --dry-run`; a release fails unless its tag, with the `v`
  stripped, is `package.json`'s `version`; and the tarball ships
  `CHANGELOG.md` from the next release (`G31`(b)).
  `tests/publish-workflow.test.ts` locks each rule. The operator's `v*` tag
  policy on the `npm` environment is the platform half of the same rule.

## [2.2.0] - 2026-09-16 · tracks media-service 3.0.1

**Minor bump.** Tracks the `media-service-m8` `3.0.1` patch release. The
supported contract stays `media-service-m8@1.1`, range `>=2.0.0 <4.0.0` — no
contract repoint, so this is not a major; a minor rather than a patch on the
same reasoning the fleet's auth client uses for its tracking releases (an
exported compatibility constant changes value).

### Changed

- `MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION` and `package.json`'s
  `mediaServiceM8.testedServiceVersion` move `3.0.0` → `3.0.1`. `3.0.1` fixes
  the service's hard purge, which answered `500` for any soft-deleted object
  that had ever had a variant generated (`media_variant` / `variant_job`
  reference `media_object` without `ON DELETE CASCADE`); it is a maintenance
  code path — nothing served over HTTP changes, no schema here moves — so
  this release exists only to keep the tracked version in step with the
  fleet's compose pins (`media-service-m8` and `fa-ui-m8` stacks re-pinned
  to `3.0.1` the same day).
- `README.md` names `3.0.1` as the tested service version.

### Unchanged, deliberately

- `MEDIA_SERVICE_M8_MIN_SERVICE_VERSION` stays `2.0.0` and
  `MEDIA_SERVICE_M8_MAX_SERVICE_VERSION_EXCLUSIVE` stays `4.0.0`: the range
  admits `3.0.1` already, and nothing on the `2.x`/`3.x` line has touched the
  `1.1` contract this plugin speaks.

## [2.1.0] - 2026-09-14 · media-service 3.x admitted (additive)

**Minor bump.** `media-service-m8` `3.0.0` ships an object-storage backend and
env-var rename — the `MINIO_*` deprecation shim is removed in favor of the
provider-neutral `S3_*` settings — with no change to the `1.1` HTTP contract
this plugin models. Widening the supported range to admit it alongside the
existing 2.x line is therefore additive, not breaking.

### Changed

- `MEDIA_SERVICE_M8_MAX_SERVICE_VERSION_EXCLUSIVE` `"3.0.0"` → `"4.0.0"`;
  `MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE` now `>=2.0.0 <4.0.0`.
  `MEDIA_SERVICE_M8_MIN_SERVICE_VERSION` stays `"2.0.0"` — the published
  `2.1.0` service remains a valid peer.
- `MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION` `"2.1.1"` → `"3.0.0"`, the
  media-sdk-m8 `1.0.0` / media-service-m8 `3.0.0` shim-removal cut this
  client's schemas were diffed against.
- `package.json` `mediaServiceM8.serviceVersionRange` →
  `">=2.0.0 <4.0.0"`, `mediaServiceM8.testedServiceVersion` → `"3.0.0"`.
- **The required `@mano8/astro-auth-m8` peer is repointed `^2.4.1` → `^2.6.0`**
  in both `peerDependencies` and `devDependencies`; the lockfile resolves
  `astro-auth-m8-2.6.0.tgz`, the registry's current `latest`. `2.5.0` and
  `2.6.0` are tracking releases — they move the auth plugin's tested
  `fa-auth-m8` issuer version `2.0.0` → `2.2.1` (the JWKS `kid`/key-binding
  remediation line the fleet's compose pins now run) and leave its
  `fa-auth-m8@2.0` contract, minimum service version and peer ranges
  unchanged, so nothing this plugin imports or adapts moves. The floor states
  the pairing the fleet is verified against rather than one it merely
  tolerates. `README.md`'s install section, which still read `^2.2.0`, now
  names the same floor.

### Fixed

- `js-yaml` `4.3.1` → `4.3.2` in the lockfile (transitive, via `astro` /
  `@astrojs/starlight` / `@astrojs/internal-helpers`), closing
  [GHSA-2883-xcg3-v3hh](https://github.com/advisories/GHSA-2883-xcg3-v3hh)
  (high: `maxTotalMergeKeys` does not bound CPU use for empty merge sources),
  which had turned CI's `npm audit --audit-level=high` gate red on this
  branch. No manifest range changes; the patch is inside every declaring
  package's existing range.

## [2.0.0] - 2026-08-30 · media-service 2.x repoint, auth generation jump

**Major bump, for two independent breaking reasons.**

1. **The supported `media-service-m8` moves from 1.x to 2.x.**
   `MEDIA_SERVICE_M8_MIN_SERVICE_VERSION` goes `1.0.0` → `2.0.0` and the
   exclusive maximum `2.0.0` → `3.0.0`, so a pre-tier `1.x` service is
   deliberately **no longer admitted**: it cannot serve the role-tier
   authorization behaviour this plugin's guards assume. A consumer pointing at a
   1.x service is refused at preflight, which is a breaking change to what this
   package works against.
2. **The required `@mano8/astro-auth-m8` peer crosses a generation**, `^1.5.0` →
   `^2.4.1`. The old range excluded every 2.x auth release, so consumers pairing
   this plugin with a 1.x auth must upgrade auth first.

No export of this package is removed or renamed; both breaking changes are to
what it requires around it.

**This section is a fold of two never-published versions.** `1.2.0` and `2.0.0`
were both numbered in source without ever being tagged — `origin`'s newest tag
is `v1.1.1` — so under the fleet's one-bump-per-unpublished-release rule they
are one release, and the number is the major the work actually earns. `1.2.0`
had been numbered a **minor** while carrying reason 1 above, which is what made
folding it the correct call rather than a tidying one.

### Added

- **Every React island root is wrapped in an error boundary** (`A-C3`). A throw
  inside `LibraryView`, `ObjectDetailView`, `UploadView`, `PresetsView` or
  `AdminMediaView` now renders the canonical `astro-ui-m8` error state instead
  of tearing down the island and leaving a blank region on the host page.
- **Dev-only `/_preview` gallery** (`A-C2`). `npm run preview:dev` mounts every
  shipped island against an in-memory stand-in for `media-service-m8`: only
  `fetch` is replaced, so the views, hooks, API wrappers and Zod schemas
  exercised are the shipped ones. `npm run preview:build` typechecks and builds
  the fixture, and CI runs both. The gallery is a development fixture and is not
  part of the published tarball.

- **Category CRUD starter page.** Starter mode now ships `/media/categories`,
  backed by the existing tenant-scoped `CategoryManager`, so consumers can
  mount category creation, rename, reparent and delete as a real page.

### Fixed

- **The tree view's category pane scrolls horizontally instead of clipping**
  (`U7`). The pane's width is fixed from `md` up (`md:w-64`) while a nested
  branch's is not, so a tree several levels deep ran off the pane edge with no
  way to reach the rest of it — every row was ellipsed at the same point and
  the indentation kept pushing the labels further right. Three changes make the
  pane show its content rather than hide it, and they only work together:
  `overflow-y-auto` becomes `overflow-auto`; the `role="tree"` list takes
  `min-w-max` so it states the width of its widest row; and
  `.fa-media-tree-name` drops `truncate` for plain `whitespace-nowrap`. A
  truncating label can never widen its list, so with the old rule the new
  horizontal bar would have had nothing to reveal. The bar is `auto`, so a
  shallow tree renders exactly as before. Carried in both the Tailwind token
  classes and the framework-neutral `media.css` fallback (`D11`).
- **The tree view's two panes are the same height, and the pane is no longer a
  fixed 16rem.** The row was `md:items-start`, so the category pane hugged its
  own content and sat as a short box beside a long results table; it is
  `items-stretch` at both widths now, so the pane takes the results column's
  height and the `max-h` only bites when the tree is the taller of the two —
  then it scrolls at the cap rather than growing the page. `min-h-0` is required
  for that scroll to engage at all, since a stretched flex item will not shrink
  below its content. The width moves from a flat `w-64` to
  `clamp(16rem, 24vw, 26rem)`: 16rem was the same pane on a 13" laptop and a 27"
  monitor and too narrow for a nested tree on both.
- **The tree pane is now complete under Tailwind alone.** The list reset and
  the child indent were the only tree geometry with no Tailwind twin — they
  existed solely in the scaffold stylesheet. A consumer that maps its own theme
  instead of loading that stylesheet (which is the documented way to use this
  package with a design system) therefore lost the indentation and the branch
  guide line entirely, and the tree read as a flat list. Both are stated as
  utilities on the elements now (`m-0 list-none p-0` on the tree list,
  `ml-1 border-l border-border pl-3` on each child group), with the scaffold
  rules kept unchanged for consumers without Tailwind.
- **The two-pane split waits for `lg`, not `md`.** At 48rem a category pane and
  a six-column table shared 768px and both were cramped, so the stacked layout
  now carries the tablet range where it reads better.
- **The results table scrolls instead of squashing.** Six columns have no
  readable narrow form, so the table sits in its own `overflow-x-auto` box with
  `min-w-[34rem]` — the `min-width` is what gives the bar something to reveal,
  since `width: 100%` alone can never exceed its wrapper. Applies to the list
  view as well as the tree view, since both render the same table.
- **The import dropzone stops borrowing the tree pane's class.** It reused
  `treePaneClassName` outright for its card look, which quietly handed it the
  pane's width and scroll behaviour too — so sizing the pane for a category tree
  would have resized a file dropzone with it. It carries
  `fa-media-transfer-dropzone` now, and with it a framework-neutral fallback it
  never had: `--active` was referenced by the runtime with no rule behind it
  (`D11`).
- **The child indent is trimmed** — `.fa-media-tree-children` `padding-left`
  `1.25rem` → `0.75rem` and `margin-left` `0.4rem` → `0.25rem`. Each level pays
  for indent *and* a `1.25rem` toggle column, so on a four-deep tree the indent
  was the largest single contributor to the width that pushed rows out of the
  pane. `0.75rem` still clears the toggle glyph, so the branch guide rule stays
  legible against the row it belongs to.

### Changed

- **`MediaLibrary.tsx` is split into modules, and the largest components are
  decomposed.** The file had grown to 1224 non-comment lines and carried the
  library, its tree pane, its transfer panel, the whole label contract and every
  Tailwind token class in one place; it is now `mediaLibraryLabels`,
  `mediaLibraryStyles`, `categoryBranch`, `MediaCategoryTreePane`,
  `MediaTransferPanel` and a 507-line `MediaLibrary`. The same pass extracts
  subcomponents and hooks from `CategoryMultiSelectView`, `CategoryManagerRow`,
  `CategoryManager`, `MediaObjectPreview` and the three library registry skins,
  and splits the two oversized tree-pane tests into focused cases. **No export,
  prop, class name or rendered markup changes** — `MediaLibraryLabels` is still
  exported from `MediaLibrary.js`, and all 237 tests pass unchanged apart from
  the ones deliberately split. It is a Codacy complexity gate the fleet keeps
  green, not a redesign.
- **The category tree pane opens with every branch collapsed.** It used to
  render the whole tree expanded, which on a deep hierarchy filled the pane
  with descendants before the user had chosen a branch and made the pane its
  widest at the moment it was least useful. The pane now tracks `expandedIds`
  rather than the inverted `collapsed` set — an empty set is the honest seed
  for "all shut", where the old set could only ever mean "all open" on first
  render because the ids it would have to hold are not known until the tree
  resolves. Nothing else about the pane's keyboard contract moves:
  ArrowRight/ArrowLeft still open and close, and `aria-expanded` still reports
  the real state. The `media-category-tree` registry skin drops its
  `defaultExpandedIds={collectExpandableIds(nodes)}` for the same reason, so
  the skin and the runtime pane stay non-divergent.
- **`UploadCompleteRequestSchema` carries `category_ids`.** The served
  `POST /media/v1/uploads/{id}/complete` has always accepted an optional
  `category_ids` that *replaces* the filing staged at initiate (`[]` completes
  the object filed into nothing), and this schema is `.strict()` — so a caller
  meaning to override the filing at complete time was rejected client-side
  before the request was ever made. Purely additive: omitting the key still
  means "keep what initiate staged", which is what this package's own upload
  controller relies on, so no existing caller changes.
- **The `media-service-m8` pairing is re-measured.**
  `MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION` and `mediaServiceM8.testedServiceVersion`
  move `2.0.0` → `2.1.1` — the service this client was actually exercised
  against, whose OpenAPI every schema here was diffed against in the same pass.
  Written ahead of the `2.1.1` tag and recorded as such, the same ordering
  inversion the workspace matrix documents for the `2.1.0` image pins; it is
  safe here in a way a pin is not, because the constant resolves nothing and
  installs nothing.
  **Neither gate moves.** `MEDIA_SERVICE_M8_CONTRACT_VERSION` stays `1.1`
  because the *contract* did not move: the service fix populates a field that
  was already declared, already documented and already populated by the list and
  write paths, so no served shape changed. `media_service`'s own
  `CONTRACT_VERSION` is still `1.1` and `tests/test_meta.py` asserts it as a
  literal — advancing this client past it would make every preflight demand a
  contract the service does not serve. The service-version range likewise stays
  `>=2.0.0 <3.0.0`, which admits the whole 2.x line, so a host on the published
  `2.1.0` passes preflight unchanged. `REPOSITORY_CONTEXT.md` additionally carried
  `>=1.0.0 <2.0.0` for that range, wrong twice over — it is a *service*-version
  range, not a range of contract versions, and the value had been left behind by
  the 2.x repoint, so it excluded every service this package admits.
  `compatibility.ts` and the `mediaServiceM8` block have been right since that
  repoint; the doc line was the outlier and is corrected in place.
- **Required auth peer raised to `@mano8/astro-auth-m8` `^2.2.0`**, in both
  `peerDependencies` and `devDependencies`. The previous `^1.5.0` range excluded
  every 2.x auth release, so this package declared it needed an auth generation
  the fleet had already left behind; the conflict was only ever suppressed by
  installing with `--legacy-peer-deps`. Consumers pairing this plugin with a 1.x
  auth must upgrade auth first. `@mano8/astro-ui-m8` stays at `^1.5.0`.
- **Category-tree responses are depth-bounded.** The Zod tree schema accepts up
  to 10 levels, matching the service default, and rejects deeper untrusted
  responses before recursive UI rendering.
- **Contract `media-service-m8@1.1`** (`P2 U12`). The compatibility helper,
  package metadata and documentation now agree on the additive media UX
  contract. The contract axis itself is additive — the client admits both
  `1.0` and `1.1` — so it is **not** what makes this release a major; the
  service-version gate above is.

- **The fleet gate exempts one authorization specifier** (remediation `W7.7`,
  decision 4). `scripts/verify-fleet-gates.mjs` is carried byte-identically by
  all four plugins, so a fleet-wide rule change lands in all four or in none.
  `no-cross-plugin-import` now permits exactly
  `@mano8/astro-auth-m8/authorization` — the pure, framework-neutral mirror of
  `auth_sdk_m8/authorization.py` — so a plugin can meet `RBAC-06`, one role
  hierarchy, by importing it rather than re-implementing it. Every other
  subpath of the auth peer stays refused. A new `authorization-purity` gate
  makes that exemption conditional: in a package that uses it, it walks the
  module's import closure and fails on React, on any bare dependency other than
  `zod`, or on any read of a runtime global. This package imports no
  authorization module today, so the second gate is inert here and nothing in
  its behaviour, surface or dependencies changes; it carries the rule so the
  fleet stays one rule.

- **Upload is a library action.** `MediaLibrary` now places an `Upload media`
  action at the right of its top toolbar and opens the upload form as an
  accessible modal. The dialog includes the existing nested user-category
  selector, closes on Escape/backdrop/completion and refreshes the library
  after a successful upload. The legacy `/media/upload` starter route opens
  this same library dialog for direct-link compatibility.
- **The required auth peer is raised to `@mano8/astro-auth-m8` `^2.4.1`** in
  both `peerDependencies` and `devDependencies`. Two separate reasons stack, and
  the floor is the higher of them. `2.3.0` coordinates the two token-refresh
  paths behind one single-flight guard; below it, a page mounting both paths
  against one expired token can issue two rotations, which `fa-auth-m8` reads as
  token reuse and answers by revoking every session for the account. This plugin
  reaches that path through `installFaAuthBrowserAdapter`, so it is behaviour
  this package depends on rather than one it merely tolerates. `2.4.0` then
  makes `@mano8/astro-auth-m8/authorization` a **supported** cross-plugin import
  surface rather than an internal module siblings happen to be able to reach —
  the guarantee the fleet's widened `no-cross-plugin-import` gate (`C12`) and
  its `authorization-purity` companion are written against. This package carries
  both gates, so it takes the floor that makes them meaningful even though its
  own adapter does not yet import the module. The previous `^2.2.0` range
  already resolved these on a fresh install; the floor states the requirement.
  The floor landed as `^2.4.0` and was repointed to `^2.4.1` once that
  tooling-alignment release was published; the lockfile resolves
  `astro-auth-m8-2.4.1.tgz`.

- **`@mano8/astro-ui-m8` is repointed `^1.5.0` → `^1.5.1`**, the published
  tooling-alignment release, so the manifest no longer names a range ahead of
  the registry. The lockfile resolves `astro-ui-m8-1.5.1.tgz`.
