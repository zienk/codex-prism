# Codex Prism · Windows preview

Independent GPL-3.0-only port by zienk, modified 2026-12-13. Based on [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) by RMvdesi and contributors. No affiliation with OpenAI or endorsement from upstream.

[Download the portable ZIP](https://github.com/zienk/codex-prism/releases/tag/v0.1.0-preview.1) · [Source](https://github.com/zienk/codex-prism/tree/codex-desktop)

## Before running

This experimental launcher opens a **separate Codex window and Chromium profile with a local debugging port**. Other programs on your computer could use that port to read or control the window. Use only on a trusted, single-user machine. The port stays open until the separate app exits, even if you close the terminal or disable the theme. Save work first. No application files are patched. A separate browser profile does not isolate all Codex data, settings or accounts.

## Windows setup

1. Install the Microsoft Store Codex package (OpenAI.Codex). Tested on 26.1209.5187.0 with its bundled Node runtime. If missing, use Node 24. No Dream Skin dependency.
2. Download the named ZIP, extract all files into a permanent folder. Do not run the upstream Antigravity installer.
3. Run Start-Prism.cmd directly. Optionally run Install.cmd to create a Start menu shortcut to that file. Keep the launcher open. Wait for the diamond at the lower right. If a separate window does not appear, quit the preview and use the original app.
4. Open the diamond for optical surfaces, aurora, motion, pixel companion and context vial. The switches are local. The disable button lasts until the page reloads.

## Removal

Quit the separate Codex app completely, including its tray process. Closing only the window can leave the debugging port open. Wait for the launcher to exit. Run Uninstall.cmd if you created a shortcut. Delete the extracted folder if desired. The profile in %LOCALAPPDATA%\CodexPrism\Profile is retained to avoid deleting user data. Original Codex launches normally from its own shortcut.

## Scope

The new Windows launcher loads local CSS, the upstream motion engine and water simulation into a verified loopback renderer owned by the launched process. It styles navigation, conversation surfaces, composer, cards and menus. It uses an original pixel companion. The launcher checks for new windows and reloads every five seconds.

Context requires a visible accessible label with an explicit used or remaining percentage. Quota requires a visible usage meter. Missing values are omitted. Busy detection depends on the stop button. No account queries, transcript collection or background quota service. This is not a full reproduction of Antigravity features.

Smoke-tested startup, sidebar, header, composer selectors, settings, reload, cleanup, shortcut creation/removal and simulated context. Live quota, real context updates, full chat streaming, layout variations, sustained performance and standalone ChatGPT builds remain unverified. Unsigned preview. Host updates can change selectors.

## Development

Run node codex/test.mjs and node --test test/vial-core.test.mjs from the source checkout. The portable distribution includes the launcher source, CSS and JS. The repository also preserves upstream sources and notices. See LICENSE, NOTICE and THIRD_PARTY_NOTICES.md.
