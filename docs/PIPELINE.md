# LS2 Multi-Agent Development Pipeline

Free-tool pipeline for Lexis Sapphire Studio projects. Copy this file plus `.github/` into any new LS2 client repo to reuse it.

## Roles

- ChatGPT: UX/UI design, creative direction, QA review. Reached through Risha (relay). Has no direct write access unless Risha connects it.
- Codex: frontend implementation and design commits.
- Muse: full-stack development and integrations.
- GitHub: central source of truth (code, issues, PRs, CI).
- Risha: product owner. Final approval on everything that reaches production.

## How work flows

1. A task becomes a GitHub Issue using the Agent Task template, labeled with one `agent:*` label, one `type:*` label, and `status:ready`.
2. The owning agent picks it up, swaps `status:ready` for `status:in-progress`, and assigns itself. That label plus assignee is the lock: no other agent touches the issue while locked.
3. Work happens on `feature/<issue-number>-<slug>`, branched from and targeting `studio-v4-redesign` (or the project's integration branch). Never commit straight to `main`.
4. The agent opens a pull request into the integration branch using the PR template, with screenshots for visual work.
5. CI (`.github/workflows/ci.yml`) runs HTML basics, a link check, and a report-only Lighthouse pass. No deploy step exists in CI.
6. ChatGPT QA reviews visual PRs (via Risha relay or its own repo access).
7. Risha approves. Only Risha merges into `main`. Production deploys happen only from `main`, only after her approval.

## Loop and conflict prevention

- One agent per issue, enforced by the `status:in-progress` lock.
- Automation only acts on issues labeled `status:ready`. Anything else is hands off.
- Bots and agents never auto-merge. Every merge to `main` is a human action by Risha.
- No agent opens a PR that only triggers another agent. Handoffs go through issues and Risha, not chained automation.
- If two agents need the same file, the second waits for the first PR to merge, then rebases.
- Branch protection on `main`: pull request required, CI status check (`validate`) required, force pushes and deletions blocked. Note: repo admins bypass protection when `enforce_admins` is off, which keeps Risha's own scheduled publishing working; agents must still use PRs.

## Notifications and sync

- GitHub native: Risha watches the repo; PR review requests and CI failures notify by email/app.
- Muse has no inbound webhook endpoint, so Muse cannot receive GitHub events in real time. The free route is scheduled polling with the `gh` CLI: list open issues labeled `agent:Muse` + `status:ready`, list open PRs, and report what changed since the last check.

### Cron spec for Muse polling (create only after Risha approves)

- Schedule: every 4 hours, daytime only (for example 8 a.m. to 8 p.m. America/Detroit).
- Destination chat: Lexis Sapphire Studio side chat `5bee24ef-5fa6-4f01-b17f-c46219d8eaa9`.
- Prompt: "Check RISHAOFFICIAL/lexis-sapphire-studio with gh: (1) open issues labeled agent:Muse and status:ready, (2) open PRs targeting studio-v4-redesign or main, (3) latest CI status on studio-v4-redesign. Report only what is new or changed since the last run. Do not start work, comment, or merge anything without Risha's approval in chat."
- Limits: polling is not real time; worst case delay equals the schedule interval. Rate limits on the GitHub API apply. The cron reports; it never acts on its own.

## Reuse checklist for a new LS2 client repo

- [ ] Copy `.github/workflows/ci.yml`, `.github/ISSUE_TEMPLATE/agent-task.yml`, `.github/pull_request_template.md`, and this file.
- [ ] Create labels: `agent:chatgpt`, `agent:codex`, `agent:Muse`, `status:ready`, `status:in-progress`, `status:needs-risha`, `type:design`, `type:build`, `type:qa`.
- [ ] Create an integration branch (for example `studio-v4-redesign` or `develop`); point all feature branches at it.
- [ ] Protect `main`: require PR, require the `validate` status check, block force pushes and deletions.
- [ ] Confirm the Pages/hosting source branch is `main` so integration work never deploys by accident.
- [ ] Set the Muse polling cron only after Risha approves the schedule.
- [ ] Write the project design spec in `docs/` before the first build issue.
