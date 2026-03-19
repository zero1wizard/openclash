# OpenClash Scope

## In scope for phase 1

- User-facing OpenClash rebrand in the shell and documentation.
- Renderer token/theme foundation.
- Dashboard route and clearer primary navigation.
- Visual refresh for profiles, proxies, rules, subscriptions, and settings.
- Runtime visibility for traffic, active profile context, and interception status.
- Validation via lint, typecheck, and practical build checks.

## Out of scope for phase 1

- Mihomo runtime rewrites.
- Large IPC contract changes.
- Full migration of every legacy packaging script and artifact name.
- New proprietary art or copied third-party branding.
- Deep Sub-Store backend redesign.

## Functional contract

- Existing categories remain reachable.
- Existing operational actions remain intact.
- New UI layers wrap current behavior rather than rewriting it.

## Capability coverage mapping

This maps the current implementation against the research matrix in [OPENCLASH_RESEARCH.md](/Users/helios/.openclaw/workspace/openclash/docs/OPENCLASH_RESEARCH.md).

| Capability | Research baseline expectation | OpenClash v1 coverage | Current implementation notes |
| --- | --- | --- | --- |
| Profile import / switch | Table-stakes across all peers | Covered | [profiles.tsx](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/pages/profiles.tsx) supports URL import, local file import, reorder, update, and active switching. |
| System proxy control | Present in CFW, Verge Rev, ClashX Meta, clash-party | Covered | Shell cards plus dedicated [sysproxy.tsx](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/pages/sysproxy.tsx) remain intact. |
| TUN control | Expected in modern Clash desktop clients | Covered | Dedicated [tun.tsx](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/pages/tun.tsx) and shell toggles remain available. |
| Proxy groups / delay / selection | Core operator workflow | Covered | [proxies.tsx](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/pages/proxies.tsx) keeps delay test, search, group expansion, and node switching. |
| Rules inspection / toggling | Important on advanced desktop shells | Covered | [rules.tsx](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/pages/rules.tsx) keeps filtering and enablement control. |
| Connections / live traffic | Expected baseline, especially for desktop tools | Covered, improved shell visibility | [connections.tsx](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/pages/connections.tsx) remains the deep view; the v1 dashboard and shell now surface live traffic state. |
| Logs / diagnostics | Expected baseline | Covered | [logs.tsx](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/pages/logs.tsx) remains intact. |
| Provider / resource management | Modern peer expectation | Covered | [resources.tsx](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/pages/resources.tsx) remains available. |
| Subscription workspace | Differentiate from older baseline tools | Covered | [substore.tsx](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/pages/substore.tsx) plus profile import hooks preserve embedded Sub-Store workflows. |
| Theme / shell consistency | Verge Rev and premium macOS tools raise the bar | Partial in upstream, strengthened in v1 | Tokenized shell styles now live in [main.css](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/assets/main.css), but more page normalization is still a v2 track. |
| Tray / menu-bar quick actions | Strong expectation on desktop | Covered, polish ongoing | Existing tray and shell cards remain; menu-bar-first quick actions are still a v2 opportunity. |
| Backup / restore / sync | Valuable power-user capability | Covered | Settings retain WebDAV and local backup controls in [settings.tsx](/Users/helios/.openclaw/workspace/openclash/src/renderer/src/pages/settings.tsx). |

## Coverage summary

- OpenClash already meets the broad capability floor defined by clash-party and the wider Clash desktop ecosystem.
- Phase 1 is about making that coverage legible through a cleaner shell, clearer hierarchy, and better runtime visibility.
- Gaps that remain are mostly product-quality gaps rather than missing core operator functions.

## Exit criteria

- OpenClash shell is the primary user-facing experience.
- Dashboard is the default route.
- Core pages are visually coherent and keep capability coverage.
- Docs explain the architecture, scope, and next phases clearly.
