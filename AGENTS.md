# Lexis Sapphire Studio agent workspace

Work from the latest `studio-v4-redesign` on a feature branch and target `studio-v4-redesign` in pull requests. Keep `main` untouched and keep this work off production.

| Partner | Responsibility |
| --- | --- |
| ChatGPT | Own UX/UI design, creative direction, and QA. Define the intended experience and verify it against the acceptance criteria. |
| Muse | Own full-stack development and integrations. Define service contracts, environment dependencies, and end-to-end behavior. |
| Codex | Own frontend implementation and GitHub commits. Implement the agreed experience, run relevant frontend checks, and prepare feature-branch pull requests. |

1. Start with [Requirements](docs/REQUIREMENTS.md) and the [Design System](docs/DESIGN-SYSTEM.md). Record open decisions and scope before implementation.
2. Use the [Handoff](docs/HANDOFF.md) to pass design specs, integration contracts, implementation status, and blockers across sessions.
3. Record review evidence in the [QA Report](docs/QA-REPORT.md) and summarize material changes in the [Changelog](docs/CHANGELOG.md).
4. Keep diffs scoped to the agreed work. Link requirements and verification in the PR description, and record any checks still pending.

Keep credentials and customer data out of the repository and QA evidence. Reference environment variable names and sanitized examples in handoffs.
