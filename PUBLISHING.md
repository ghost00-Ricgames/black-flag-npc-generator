# Maintainer release process — v0.2.3 and later

The repository already exists at https://github.com/ghost00-Ricgames/black-flag-npc-generator and is public. For new updates, work on a named branch, test, open a PR, and merge to `main`. The module is distributed from GitHub Releases, not the Foundry package directory.

## Before merging a release

1. Update `module.json` `version`, `compatibility.verified`, and `download` URL together with `package.json` and the `VERSION` constant in `scripts/data.mjs`.
2. Update `CHANGELOG.md`, `BETA-RELEASE.md`, README, and compatibility notes as needed.
3. Run `npm run check && npm test` with Node.js 22 or newer.
4. Open a pull request against `main` and confirm the **Validate NPC Generator** workflow passes. Review the changes and merge.
5. A change to `module.json` merged to `main` triggers **Package Foundry module**, which runs tests, packages the ZIP, tags the commit from the manifest version, and publishes a GitHub pre-release for any `0.x` version.
6. Verify the workflow succeeded and the new tag has `black-flag-npc-generator.zip` and `module.json` assets. Test installation or update using the stable manifest URL below.

## Install / update manifest

`https://raw.githubusercontent.com/ghost00-Ricgames/black-flag-npc-generator/main/module.json`

GitHub's `/releases/latest/` does not resolve prereleases. Foundry should always use the **raw `main` manifest**, which points to the specifically versioned release ZIP. **Do not merge the version bump if the packaging workflow is not in place or permissions are insufficient.**

When publishing the first stable `v1.0.0`, review the workflow's prerelease flag and beta notes.