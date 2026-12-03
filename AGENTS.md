# AGENTS.md — Nexova Solutions AI Engineering Monorepo

> Operational instructions for all AI coding agents working in `4GeeksAcademy/rafaelcrego-nexova-ai-engineering`.
> Company context is anchored in `./BRIEFING.md` (**Nexova Solutions**). Do not generate generic boilerplate or invent company facts outside `./BRIEFING.md` and `./memory-bank/`.

---

## 1. Mandatory Session Startup Protocol

Before analyzing tasks, proposing plans, or modifying any file, **read the following files in order**:

1. `./memory-bank/projectbrief.md` — Nexova Solutions business overview, core bottlenecks, departments, and program objectives.
2. `./memory-bank/productContext.md` — Service lines, SLAs, commercial terms, and GDPR / human-in-the-loop guardrails.
3. `./memory-bank/techContext.md` — Verified devcontainer stack, monorepo folder map, application layer paths, and current technical constraints.
4. `./memory-bank/progress.md` — Verified milestone status, what currently exists in the repo, and upcoming planned milestones.
5. `./BRIEFING.md` — Consult whenever you need exact Nexova metrics, department leaders, SLAs, or domain constraints.

Also check `./.agents/rules/` for active architectural and domain rules, and `./.agents/skills/` for reusable workflows matching the current request.

---

## 2. Directory Boundaries (Do Not Confuse)

### Agent Configuration vs. Product Code
- **`./.agents/`** (`./.agents/rules/`, `./.agents/skills/`): **Coding-agent configuration** used by AI assistants while developing this repository.
- **`./agents/`** and **`./skills/`**: **Product runtime code folders** reserved for Nexova's own AI agents and reusable capabilities built in later milestones. Never mix, move, or delete them when editing coding-agent config.

### Canonical Application Layer Paths
Do **not** invent parallel top-level app folders (such as `apps/`, `frontend/`, `backend/`, or `web/`). Place all application code strictly inside the monorepo's canonical layer paths once each milestone calls for it:

- **`./uis/website`** — Public-facing corporate website for Nexova Solutions (home route `/`, brand, services, and copy aligned with `./BRIEFING.md`).
- **`./uis/backoffice`** — Internal Nexova operations app for staff teams (own layout, separate from the public site, entry view on `/`).
- **`./services/<service-name>`** — Backend APIs and background workers (one subfolder per service, e.g., `./services/recruitment-api`).
- **`./packages/shared`** — Shared TypeScript packages (`@repo/shared-types`).
- **`./data/{raw,pipelines,process,eval}`** — Datasets, ETL/ELT pipelines, processed artifacts, and evaluation sets.

---

## 3. Mandatory Pre-Commit Workflow (5 Ordered Steps)

Before creating any commit on a feature branch, execute these **5 steps in strict order**:

1. **Audit Scope & Diff:** Run `git status` and `git diff` to confirm every modified or created file belongs strictly to the current task/milestone, sits in the canonical monorepo path, and contains zero unsolicited code edits or stray temporary files.
2. **Verify Domain & Structural Alignment:** Cross-check all copy, metrics, department names, SLAs, and architectural paths against `./BRIEFING.md`, `./memory-bank/techContext.md`, and `./.agents/rules/`. Confirm no protected file was altered without approval.
3. **Run Applicable Quality Checks:** Whenever code or typed specs are touched, run the relevant checks for the affected package(s) (e.g., `pnpm lint`, `pnpm typecheck` / `npx tsc --noEmit`, `pytest`, or build commands). For documentation-only milestones, verify Markdown links, YAML frontmatter (`name` matching skill folder), and required directory paths exist cleanly.
4. **Update Project Memory:** Update `./memory-bank/progress.md` (and `./memory-bank/techContext.md` if stack/dependencies or services changed) so the memory bank stays strictly synchronized with the actual repository state.
5. **Human-in-the-Loop Confirmation:** Present a concise summary of changed files, verification results, and proposed Conventional Commit message (`feat:`, `docs:`, `chore:`, `fix:`) and wait for explicit developer confirmation before running `git commit`, `git push`, or opening a Pull Request.

---

## 4. Protected Paths (Require Explicit Developer Confirmation)

Agents **MUST NOT** modify, overwrite, rename, or delete any of the following without explicit developer approval in the current session:

- `./BRIEFING.md` — Official Nexova Solutions company briefing (approved in Milestone 0).
- `./company-choice.md` — Approved Milestone 0 company choice and agent concept.
- `./.devcontainer/devcontainer.json` — Codespaces container definition (Python 3.12, Node 22, Docker, extensions, forwarded ports).
- `./AGENTS.md` and `./.agents/rules/*` — Core agent governance rules (propose edits in Plan mode first).
- `./packages/shared/*` — Shared cross-workspace contracts (`@repo/shared-types`) once consumed by multiple services/UIs.
- `./infra/*` — Infrastructure, deployment, and environment configurations.
- `./data/raw/*` and `./data/eval/*` — Source datasets and evaluation benchmarks (treat as immutable unless explicitly updating eval suites).

---

## 5. Working Conventions

- **Plan-First for Code:** Use read-only exploration and produce a concrete plan before modifying application code.
- **Branching:** Never commit directly to `main` for new milestones; work on a dedicated feature branch (e.g., `feature/agent-memory-bank`) and open a Pull Request targeting `main`.
- **Honesty & Grounding:** Only report facts verified directly in repository files or executed command outputs. Never fabricate ports, dependencies, endpoints, or completed milestones.
- **Language:** Repository technical documentation, code, specs, commits, and PRs are written in **English** (aligned with `./BRIEFING.md` and `./company-choice.md`).
