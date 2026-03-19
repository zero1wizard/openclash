# OpenClash Architecture And Plan

## Architecture snapshot

### Runtime layers

1. Electron main process
   - App lifecycle, tray, updater, deep links, floating window, system integration, Mihomo process orchestration.
   - Main entry: `src/main/index.ts`.
2. Shared layer
   - Shared i18n resources and TypeScript model definitions.
   - Shared entry points: `src/shared/i18n.ts`, `src/shared/types.d.ts`.
3. Renderer shell
   - React + HeroUI + Tailwind 4 app rendered through `src/renderer/src/main.tsx` and `src/renderer/src/App.tsx`.
   - Existing architecture uses route pages plus a card-heavy sidebar for live operational controls.
4. Configuration/data hooks
   - SWR-backed hooks wrap IPC fetchers and event refresh for app config, profiles, groups, and rules.
   - Key hooks: `use-app-config`, `use-profile-config`, `use-groups`, `use-rules`, `use-controled-mihomo-config`.
5. Feature pages
   - Primary workflows already exist for profiles, proxies, rules, Sub-Store, settings, connections, override, DNS, TUN, logs, and resources.

### Strengths

- Clear split between main, renderer, and shared layers.
- Existing IPC-backed hooks make UI refresh work low-risk.
- Functional feature coverage is already broad enough for an OpenClash v1.

### Gaps found

- Visible branding is still upstream-heavy across shell text, docs, and packaging.
- Navigation mixes primary destinations and live widgets without enough hierarchy.
- Theme customization exists, but there was no OpenClash token layer for shared styling.
- Core pages were functional but structurally inconsistent.

## Phased plan

### Phase 0

- Analyze architecture and visible branding touchpoints.
- Define scope boundaries for a v1 foundation instead of a full product rewrite.

### Phase 1

- Rebrand user-facing shell and product copy to OpenClash where low-risk.
- Add a reusable token/theme layer.
- Introduce a default dashboard route.
- Refresh dashboard, profiles, proxies, rules, subscriptions, and settings.
- Improve navigation consistency while preserving category capability coverage.

### Phase 2

- Normalize secondary pages: resources, override, DNS, TUN, sysproxy, logs, and connections.
- Expand new OpenClash copy to all locales.
- Reduce remaining visual divergence in list rows and toolbars.

### Phase 3

- Finish artifact and executable naming migration.
- Review deep link and OS integration naming.
- Update screenshots and release/distribution metadata.

### Phase 4

- Add richer dashboard telemetry and health summaries.
- Add navigation search or command palette.
- Unify settings IA further and reduce long-form sprawl.

## Implementation guidance

- Reuse current IPC contracts and hooks rather than changing runtime semantics.
- Prefer shared OpenClash renderer primitives over page-specific CSS.
- Keep packaging and ecosystem cleanup as a follow-up track unless required for shipping.
