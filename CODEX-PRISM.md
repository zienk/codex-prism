# Codex Prism Native · Windows

Independent adaptation by zienk, modified 2026-12-13. Based on [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) by RMvdesi and contributors. GPL-3.0-only. No endorsement by upstream or OpenAI.

[Download the Native ZIP](https://github.com/zienk/codex-prism/releases/download/native-v0.2.0/Codex-Prism-Native-Windows.zip)

## Install

Extract the ZIP to a folder and run Install.cmd once. After saving work, fully quit Codex and reopen it using the usual icon. There is no extra app, sign-in, debugging port or startup task. Run Uninstall.cmd to restore the previous appearance before changing themes manually.

Requires the Windows OpenAI.Codex package and an existing config.toml. Tested against the appearance schema of 26.1209.5187.0. Uses bundled Node or an existing Node installation. No administrator permissions needed.

## What changes

Native dark appearance with a near-black surface, pale text, blue accent, violet skill color and Windows typography. Only desktop.appearanceTheme and desktop.appearanceDarkChromeTheme are set. Previous appearance entries are saved in prism-appearance-v1.json next to config.toml. Complex TOML layouts can be rejected without changes.

This is a palette and font preset. The native appearance API does not render the Antigravity dashboard, particle rim, animated water, mascot or custom layout. The earlier experimental launcher is excluded from this ZIP. If you installed its shortcut, use its own Uninstall.cmd and quit its separate window. Do not run the Antigravity installer.

## Development

Run node codex/native.test.mjs. The named ZIP includes all native installer source. The repository preserves upstream code, the earlier experimental renderer and notices.
