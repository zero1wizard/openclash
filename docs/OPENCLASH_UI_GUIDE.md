# OpenClash UI Guide

## Design direction

- Tone: operational, desktop-native, and crisp.
- Visual signature: cyan routing accents with amber glow highlights.
- Goal: dense controls should feel structured, not cluttered.

## Token layer

Tokens live in [main.css](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/assets/main.css).

- `--oc-bg`
- `--oc-bg-elevated`
- `--oc-bg-panel`
- `--oc-fg`
- `--oc-muted`
- `--oc-border`
- `--oc-accent`
- `--oc-accent-strong`
- `--oc-glow`

## Shared shell classes

- `oc-sidebar-shell`
- `oc-main-shell`
- `oc-page`
- `oc-hero`
- `oc-section`
- `oc-nav-item`
- `oc-link-card`

## Page pattern

1. `BasePage`
2. `PageHero`
3. `SectionCard`
4. Existing feature content inside the section blocks

## Interaction rules

- Primary destinations stay in the shell.
- Live operational modules can stay dynamic and rearrangeable.
- Dense views should expose one obvious filter/search control near the top.
- Summary stats should orient the operator before raw lists.

## Content rules

- Prefer “subscriptions” as the user-facing label for Sub-Store operations.
- Keep descriptions operational and short.
- Add new shell-level visuals through tokens first, not page-specific hacks.
