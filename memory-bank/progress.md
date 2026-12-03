# Progress — Nexova Solutions AI Engineering Monorepo

> Last verified against `https://github.com/4GeeksAcademy/rafaelcrego-nexova-ai-engineering` and `learn.4geeks.com` (`spain-aie-pt-7`) on **2026-12-02**.

## 1. Completed Milestones
- **Milestone 0 — Choose Your Company (C01-M1):** **Completed & Approved** ✅
  - Repository created under `4GeeksAcademy/rafaelcrego-nexova-ai-engineering` from `ai-engineering-company-project-monorepo`.
  - `./BRIEFING.md` populated verbatim with `nexova-BRIEFING.en.md` (11,421 bytes).
  - `./company-choice.md` authored selecting **Nexova Solutions** (focus: Recruitment Operations, Corporate Training, and Screening Agent).
  - Codespace environment (`.devcontainer/devcontainer.json`) verified loading cleanly.

## 2. In Progress
- **Milestone — AI-driven Engineering (C01-M4 · branch `feature/agent-memory-bank`):**
  - [x] `memory-bank/` created (`projectbrief.md`, `productContext.md`, `techContext.md`, `progress.md`) grounded in `./BRIEFING.md` and real repo structure.
  - [x] Root `./AGENTS.md` created with startup protocol, 5-step mandatory pre-commit workflow, protected paths, and canonical application layer paths (`./uis/website`, `./uis/backoffice`, `./services`).
  - [x] `./.agents/rules/` populated with 3 scoped rules (`monorepo-architecture.md`, `nexova-domain-guardrails.md`, `git-pr-and-spec-discipline.md`).
  - [x] `./.agents/skills/nexova-feature-spec/SKILL.md` created with single objective, documented inputs, and verifiable acceptance criteria.
  - [ ] Pending developer review in limbo, push to `feature/agent-memory-bank`, PR against `main` (linking directly to `AGENTS.md`), and submission on 4Geeks campus.

## 3. What Does Not Exist Yet (Intentionally Deferred)
- `./uis/website` — Public corporate website (planned for C02 Web UI Fundamentals with Tailwind).
- `./uis/backoffice` — Internal operations UI (planned for C07 Frontend Development with Coding Agents).
- `./services/*` — Backend APIs and services (planned for C08–C09 Backend / FastAPI milestones).
- `./agents/*` & `./skills/*` product runtime implementations (planned for C17–C20 RAG & Agentic Engineering).
- Root `package.json` / `pyproject.toml` workspace configuration and CI pipelines.

## 4. Planned Next Steps
1. Review and approve the `feature/agent-memory-bank` PR, submit the PR URL on 4Geeks, and merge into `main` once approved by the instructor.
2. Advance into **C02 — Web UI fundamentals with Tailwind** to specify and build the public corporate website in `./uis/website` using the `nexova-feature-spec` skill first.
3. Advance into **C03 — Command Line, Git and GitHub** and **C04 — Personal assistants with OpenClaw** following the monorepo conventions locked in `./AGENTS.md`.
