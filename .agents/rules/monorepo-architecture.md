---
description: "Enforces canonical monorepo directory boundaries, application layer paths (/uis/website, /uis/backoffice, /services), and separation between coding-agent config (./.agents/) and product code (/agents, /skills)."
alwaysApply: true
---
# Rule · Monorepo Architecture & Directory Boundaries

**Scope:** Always active across the entire `rafaelcrego-nexova-ai-engineering` repository.

## Rationale
`README.md`, `uis/README.md`, `services/README.md`, `agents/README.md`, and `skills/README.md` define a strict monorepo layout for the 24-week Nexova Solutions program. Creating parallel trees (such as `frontend/`, `backend/`, or `apps/`) or mixing IDE agent configuration with product code folders breaks downstream milestones and evaluation checks.

## Mandatory Rules
1. **Use canonical application layer paths only:**
   - Public corporate website → `./uis/website` (home route `/`, brand and copy aligned with `./BRIEFING.md`).
   - Internal staff operations app → `./uis/backoffice` (separate layout from public site, entry view on `/`).
   - Backend APIs and workers → `./services/<service-name>` (one subfolder per service).
   - Shared TypeScript types → `./packages/shared` (`@repo/shared-types`).
   - Never create parallel top-level folders such as `frontend/`, `backend/`, `web/`, `app/`, or `apps/`.
2. **Keep `./.agents/` strictly separate from `/agents` and `/skills`:**
   - `./.agents/rules/` and `./.agents/skills/` hold **coding-agent instructions** only.
   - `./agents/` and `./skills/` hold **Nexova product runtime code** for later milestones. Never place IDE config inside `./agents/` or `./skills/`, and never delete their template scaffolds (`_template/`, `tools/`, `data-analysis/`).
3. **Do not scaffold premature apps:** Do not create `./uis/website`, `./uis/backoffice`, or `./services/*` code until the current milestone explicitly requests it.
4. **Respect scope on documentation tasks:** When asked to analyze, plan, or update documentation (`*.md`), never modify application code, `.devcontainer/`, or `packages/shared/`.
