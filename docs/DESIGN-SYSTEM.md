# Design system

ChatGPT owns creative direction and records approved design changes here. Codex implements approved changes in the shared frontend. This baseline reflects [styles.css](../styles.css) on `studio-v4-redesign`.

| Area | Current baseline |
| --- | --- |
| Background and surfaces | `--bg` #000000, `--bg-alt` and `--card` #1d1d1f, `--card-hover` #2d2d2f |
| Text and borders | `--text` #f5f5f7, `--muted` #a1a1a6, `--border` #424245 |
| Brand and interaction | `--navy` #0f1f38, `--sapphire` #1e5aa8, `--blue` #2997ff, `--blue-hover` #0071e3, `--gold` #c9a227, `--gold-light` #d4af37 |
| Typography | Inter for body text with system fallbacks. Fraunces at weight 600 for headings with Georgia as fallback. |
| Layout | The shared container has a 1024px maximum width and 22px side padding. The narrow variant has an 820px maximum width. |
| Navigation | The desktop header is sticky. At 1200px and below, its links wrap into a horizontally scrollable row. |

For each changed component, specify anatomy, content, responsive behavior, and interaction states. Include keyboard focus and, where relevant, loading, empty, error, success, and disabled states. Verify text and control contrast against the actual surface and check that reduced-motion preferences are respected where animation changes.

Record approved changes with the affected token or selector, design reference, and linked requirement. Redesign changes to the baseline are open until ChatGPT records them.
