# OpenClash

OpenClash is a desktop control surface for Mihomo. This repository is evolving from the upstream Clash Party codebase toward an OpenClash-specific product with a clearer shell, stronger navigation, and a maintainable theme/token foundation.

## Positioning

- Operator-first desktop workflow for profiles, proxies, rules, subscriptions, and settings.
- Phase 1 keeps category capabilities functionally covered while redesigning the app shell and primary surfaces.
- No assets or branding are copied from `clashmac.app`.

## Documentation

- [OPENCLASH_PLAN.md](/Users/helios/.openclaw/workspace/openclash/docs/OPENCLASH_PLAN.md)
- [OPENCLASH_SCOPE.md](/Users/helios/.openclaw/workspace/openclash/docs/OPENCLASH_SCOPE.md)
- [OPENCLASH_UI_GUIDE.md](/Users/helios/.openclaw/workspace/openclash/docs/OPENCLASH_UI_GUIDE.md)
- [OPENCLASH_RESEARCH.md](/Users/helios/.openclaw/workspace/openclash/docs/OPENCLASH_RESEARCH.md)

## Setup

```bash
pnpm install
pnpm dev
```

Validation:

```bash
pnpm lint:check
pnpm typecheck
pnpm exec electron-vite build
```

## Screenshot placeholders

- `images/openclash-dashboard-placeholder.png`
- `images/openclash-profiles-placeholder.png`
- `images/openclash-proxies-placeholder.png`
- `images/openclash-rules-placeholder.png`
- `images/openclash-subscriptions-placeholder.png`
- `images/openclash-settings-placeholder.png`

## Notes

- Legacy upstream scripts and naming still exist outside the v1 foundation scope.
