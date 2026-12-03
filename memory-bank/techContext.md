# Tech Context — Nexova Solutions Monorepo

> Every version, tool, port, and folder path below is verified directly against `4GeeksAcademy/rafaelcrego-nexova-ai-engineering` (`main`, audited 2026-12-02).

## 1. Verified Development Environment (`.devcontainer/devcontainer.json`)
- **Container Name:** `ai-engineering-monorepo`
- **Base Image:** `mcr.microsoft.com/devcontainers/base:ubuntu-24.04` (`remoteUser: "vscode"`)
- **Runtimes & Package Managers:**
  - **Python `3.12`** (with JupyterLab enabled) + **`uv`** (`UV_LINK_MODE=copy`; `postCreateCommand` runs `uv sync && uv cache clean` if root `pyproject.toml` exists).
  - **Node.js `22`** + **`pnpm@latest`** via Corepack (`COREPACK_ENABLE_DOWNLOAD_PROMPT=0`; `postCreateCommand` runs `pnpm install` if root `package.json` exists).
- **Platform Features:** `docker-outside-of-docker:1`, `github-cli:1` (`gh`), `sshd:1`.
- **Forwarded Ports:**
  - `3000` — Frontend / Web UIs
  - `8000` — Backend APIs
  - `5678` — Workflow automation (n8n)
- **Pre-installed VS Code Extensions:** `4geeks.4geeks-student`, `ms-python.python`, `ms-python.vscode-pylance`, `ms-toolsai.jupyter`, `ms-azuretools.vscode-docker`, `esbenp.prettier-vscode`, `dbaeumer.vscode-eslint`, `usernamehw.errorlens`, `eamodio.gitlens`.

## 2. Canonical Monorepo Structure & Application Layer Paths

### Coding-Agent Configuration (IDE / Development Tooling)
- `./AGENTS.md` — Root operational manual for AI coding agents.
- `./.agents/rules/` — Scoped engineering & domain rules for coding agents.
- `./.agents/skills/` — Reusable workflow skills for coding agents (`<skill>/SKILL.md`).
- `./memory-bank/` — Persistent business, product, technical, and progress context.

### Application Layer Paths (Canonical — Do NOT Invent Parallel Trees)
- **`./uis/website`** — Public-facing corporate website for Nexova Solutions (home route `/`, brand & copy aligned with `./BRIEFING.md`). *(Not created yet; reserved for upcoming frontend milestones.)*
- **`./uis/backoffice`** — Internal Nexova operations application (separate layout from public website; entry view on `/`). *(Not created yet; reserved for upcoming frontend/full-stack milestones.)*
- **`./services/`** — Backend APIs and background workers, one subfolder per service (e.g., `./services/<service-name>`). *(Currently contains template `README.md` / `README.es.md` only.)*

### Supporting Product & Platform Folders (Existing in Template)
- **`./agents/`** — Product runtime AI agents (one subfolder per agent; currently holds `_template/agent.py` [empty] and `tools/`). **Distinct from `./.agents/`.**
- **`./skills/`** — Product runtime reusable capabilities (currently holds `_template/SKILL.md` [empty], `code-review/`, `data-analysis/` with `common_metrics.md` & `pandas_clean.py`, `research/`). **Distinct from `./.agents/skills/`.**
- **`./data/`** — `raw/` (immutable landing zone), `pipelines/` (ETL/ELT), `process/` (cleaned datasets), `eval/` (evaluation benchmarks).
- **`./packages/shared/`** — Shared TypeScript contract package (`@repo/shared-types` v`0.0.1`; `types/index.ts` currently exports placeholder `Id = string` and `BaseEntity`).
- **`./mcps/`**, **`./workflows/`**, **`./docs/`**, **`./infra/`**, **`./internal/`**, **`./scripts/`**, **`./shared/`** — Template scaffolds containing only `README.md` and `README.es.md`.

## 3. Legacy Company Systems (Context to Replace / Integrate)
Per `./BRIEFING.md` (CTO Sergio Molina, 6-person team), Nexova currently operates disconnected tools with zero centralized telemetry/logging and manual deployments:
- HubSpot CRM (~40% adoption), legacy Zendesk helpdesk, Google Workspace (Sheets/Forms/Drive), and a custom 2010s internal ATS.

## 4. Current Technical Constraints (Verified State)
1. **No runnable apps yet:** Neither `./uis/website`, `./uis/backoffice`, nor any service under `./services/` exists yet. Do **not** scaffold application code during C01 Milestone 1.
2. **No root workspace runner yet:** No root `package.json`, `pnpm-workspace.yaml`, or `pyproject.toml` exists yet (`packages/shared/package.json` is standalone).
3. **`CONTEXT.md` is still the default placeholder:** Evaluation for C01 anchors company context on `./BRIEFING.md` and `./memory-bank/`; do not overwrite `CONTEXT.md` until explicitly requested by a later milestone.
4. **Remote cloud environment:** Development runs primarily in GitHub Codespaces, so all team/project skills and rules must be versioned inside the repository (local user-profile skills are unavailable in Codespaces).
