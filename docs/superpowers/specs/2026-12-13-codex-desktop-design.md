# Codex Prism for Windows

Target Codex Desktop 26.1209.5187.0 first. Redesign the entire visible interface in the visual language of Obsidian Prism. Use Codex's own information architecture and working controls as anchors. Rework palette, type hierarchy, spacing, surfaces, icon treatments, borders, light, depth and motion together. Support light and dark variants. The transformation must be unmistakable even with motion disabled.

## Visual direction and layout

Use the upstream Prism surfaces, optical rims, contrast and spring timing as references. Build a shared palette and material system with host-specific geometry. Avoid imposing Antigravity panel positions on either host.

- Turn the project and thread rail into layered glass with a luminous selection marker and distinct nested states. Refit it when collapsed.
- Carry the aurora across the workspace. Give the conversation header, messages, code, tool results, diffs and side panels distinct Prism treatments. Protect text contrast and syntax colors.
- Make the composer a sculpted glass focal point. Align the rim, focus light, model selector, attachments and send/stop controls as a unit. Reflow around multiline input. Place the vial and mascot only where they clear the controls.
- Restyle menus, settings, dialogs, tooltips, empty states and scrollbars consistently. Check hover, focus, pressed, disabled and streaming states.
- Start with Codex Desktop. If ChatGPT PC uses a separate layout, map its history rail, chat, composer and tools independently. Verify each host before claiming support.

Keep the Antigravity installer separate. Build on the fork without requiring Dream Skin.

## Integration gate

Start with a reversible proof on a separate test instance. Verify a supported way to attach and remove visual enhancements, then demonstrate a complete themed conversation view covering the rail, transcript and composer, followed by complete cleanup. Do not patch the installed executable, change account settings or restart an active session. If in-app integration is unavailable, report the gap before substituting a separate companion window.

## Components

- Keep Codex-specific selectors and lifecycle in one adapter. Disable individual features when their targets disappear. Never replace native input or intercept shortcuts.
- Adapt motion-engine.js for buttons, menus and sidebar transitions. Add subtle aurora, glass edges and text fade without delaying streamed text. Follow reduced-motion preferences and suspend animation when unfocused.
- Render vial-core.js with the active conversation's reported context usage and capacity. Show quota separately with its reset time when available. Clear stale values on thread changes. Hide unsupported metrics. Never assume a fixed 512K limit.
- Map visible working, idle, completion and error states to a pixel mascot. Show only exposed progress. Keep controls clear and make each effect independently optional.
- Keep preferences local. Collect no chat content. Provide a master switch, performance mode and removal command that dispose observers, styles, timers and canvases.

## Acceptance

Test state transitions, unavailable data, changing threads and repeated enable/disable cycles. Compare screenshots against upstream Prism and the original host in both themes, at narrow and wide widths. Check glass, lighting, spacing and visual hierarchy with motion disabled. Verify typing, copy, scrolling, streaming, resizing and focus. Check idle CPU, teardown and relaunch. Document actual results and unsupported features. Ship a Windows package with install, rollback, source and license notices only after live verification.
