# Compatibility — Foundry VTT 14.371

Audit date: 2026-12-07. Module: Black Flag NPC Generator **0.2.3**. Black Flag Roleplaying system version: **3.0.079** (latest published system at audit).

## Official Foundry 14.371 breaking changes

- **Duplicate IDs**: Foundry rejects `keepId:true` creation when the ID exists. Our code clears the source Actor `_id` and explicitly calls `Actor.create` and `JournalEntry.create` with `{keepId:false}`. The generator does not use `createOrReplaceDocuments` because it always creates new documents and should not replace existing data.
- **Setting key/scope reassignment**: not used. Settings remain registered under the module namespace and only their values are changed. Both custom table packs and the optional ChatGPT setting are GM-restricted world settings.
- **Player-authored script macros**: not used; NPC Generator does not create or execute script macros.

Other 14.371 changes predominantly concern security, the canvas, and Foundry infrastructure and do not affect the generator's ApplicationV2 rendering, NPC Biography field, or Journal creation based on a source inspection.

## Verification scope

- Checked public module source, GitHub issues, and release metadata on 2026-12-07. No issue or PR reports existed in the repository at audit time.
- Compared the official 14.371 release notes and the current published Black Flag system compatibility information.
- Ran source syntax checks, generation tests, ApplicationV2 mocked render tests, and document-creation tests.
- **Not tested in an actual Foundry 14.371 world**; users should verify the Actors sidebar launcher, custom modes, rerolls/locks, Actor and Journal creation, Biography, settings, and ChatGPT prompt copying after making a world backup.

## Install / update

Foundry Add-on Modules → Install Module → Manifest URL:

`https://raw.githubusercontent.com/ghost00-Ricgames/black-flag-npc-generator/main/module.json`

For Black Flag Roleplaying 3.0.079; the manifest allows Foundry 14.359 or newer within V14 and declares 14.371 as verified by source audit and automated tests. Live compatibility reports are welcome at the GitHub Issues page.

Official release notes: https://foundryvtt.com/releases/14.371