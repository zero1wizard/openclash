# OpenClash Research

## Research basis

This pass used the current Clash ecosystem as the capability baseline and translated that into a v1 shipping scope for OpenClash. The comparison set intentionally mixes a historical baseline, a current cross-platform peer, a macOS-native reference, and the closest upstream feature surface.

Products reviewed:

- Clash for Windows: historical baseline for profile import, system proxy, mode switching, TUN, logs, and connections workflows.
- Clash Verge Rev: modern cross-platform reference with a denser shell, service mode, profiles, script support, and a broad Mihomo-facing settings surface.
- ClashX Meta: macOS-native reference for menu-bar-first control, profile switching, proxy mode control, and low-friction system integration.
- Mihomo Party / clash-party baseline: closest upstream implementation reference for current code coverage, including Sub-Store, override, resources, DNS, TUN, logs, and connections.

## Competitor capability matrix

| Capability | Clash for Windows | Clash Verge Rev | ClashX Meta | clash-party baseline | OpenClash current state |
| --- | --- | --- | --- | --- | --- |
| Profile import / switch | Yes | Yes | Yes | Yes | Yes |
| System proxy control | Yes | Yes | Yes | Yes | Yes |
| TUN / virtual interface control | Yes | Yes | Partial to platform-specific | Yes | Yes |
| Proxy groups and latency testing | Yes | Yes | Yes | Yes | Yes |
| Rules inspection / rule toggling | Baseline inspection | Yes | Limited compared with Windows shells | Yes | Yes |
| Connections and traffic visibility | Yes | Yes | Menu-bar oriented status view | Yes | Yes |
| Logs / diagnostics | Yes | Yes | Basic | Yes | Yes |
| Resource / provider management | Partial | Yes | Limited | Yes | Yes |
| Sub-Store or subscription workspace | No native equivalent | Partial ecosystem support | No native equivalent | Yes | Yes |
| Theme / shell customization | Limited | Strong | macOS-native visual polish | Strong | Partial, strengthened in v1 |
| Tray / menu-bar-first quick actions | Yes | Yes | Strong | Yes | Yes, needs polish |
| Backup / restore / sync | Limited | Partial | Limited | Yes | Yes |

Interpretation:

- Clash for Windows still defines the minimum expectation for a desktop Clash controller: profile lifecycle, quick mode switches, system proxy, TUN, connections, and logs.
- Clash Verge Rev raises the modern bar on breadth and shell density, especially around settings, scripts, and operational surfaces.
- ClashX Meta shows the usability standard for macOS-native quick control: compact, menu-bar-first, low-friction actions with polished visual hierarchy.
- clash-party baseline already gives OpenClash broad feature coverage; the gap is product framing, prioritization, and shell quality rather than missing core operations.

## Must-have v1 feature checklist for OpenClash

- OpenClash-branded shell, navigation, and docs without removing existing Mihomo-backed operations.
- Default dashboard that explains product posture, current active profile, routing mode, and quick entry points.
- Clear primary navigation for the workflows users reach first: dashboard, profiles, proxies, rules, subscriptions, settings.
- Visible runtime status for active profile, mode, TUN/system proxy state, and live traffic.
- Stable profile workflow: import remote/local configs, reorder, edit, activate, refresh.
- Stable proxy workflow: group inspection, latency tests, node switching, filtering.
- Stable rule workflow: search, inspect, enable/disable.
- Subscription workspace via Sub-Store integration.
- Settings coverage for theme, startup, shell organization, backups, and Mihomo runtime behavior.
- Keep secondary operational pages reachable: connections, logs, resources, DNS, sniffer, override, TUN, sysproxy, core settings.

## V2+ differentiators

- Menu-bar-first quick actions on macOS with richer instant actions instead of only opening the full window.
- More opinionated live telemetry: session trends, policy hit summaries, provider freshness, and anomaly indicators.
- Command palette or search-driven navigation for dense operator workflows.
- Stronger onboarding for first-run setup, profile import, TUN permissions, and safe defaults.
- Cross-device sync for shell settings, profile metadata, and backup health.
- Better explanation layer for routing decisions: why a rule matched, why a proxy was picked, and what changed recently.
- Optional advanced automation around smart routing, scheduled health checks, and recovery flows.

## UX principles derived from clashmac-style references

These are original product principles, not copied visuals or branding:

- Menu-bar-first mindset: treat the desktop shell as a quick-control surface, not only a settings dump.
- Highest-signal information first: current profile, routing mode, traffic, and system interception state should be readable in seconds.
- Mac-native calm: use elevated surfaces, restrained color accents, and precise spacing instead of loud or noisy panels.
- Immediate actions near status: if a user can see posture, they should also be able to jump directly into the fixing workflow.
- Compact operational density: advanced surfaces can be information-rich, but they still need obvious grouping and hierarchy.
- Data should feel inspectable: traffic and routing status should read like instrumentation, not decoration.
- Preserve cross-platform practicality: premium polish should not depend on copied macOS branding or platform-exclusive art.

## Sources

- Clash for Windows docs: https://docs.clashforwindows.app/
- Clash Verge Rev repository: https://github.com/clash-verge-rev/clash-verge-rev
- ClashX Meta repository: https://github.com/MetaCubeX/ClashX.Meta
- Mihomo Party repository: https://github.com/mihomo-party-org/mihomo-party
- clashmac.app reference site: https://clashmac.app/
