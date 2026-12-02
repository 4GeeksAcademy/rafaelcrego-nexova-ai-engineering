---
description: "Enforces Plan-First development, feature-branch workflow, Conventional Commits, and root-cause debugging before editing any code or specifications."
globs: ["**/*.ts", "**/*.tsx", "**/*.py", "**/*.json", "**/*.yml", "**/*.yaml", "plans/**"]
alwaysApply: false
---
# Rule · Plan-First, Git Discipline & Root-Cause Verification

**Scope:** File-pattern (`**/*.ts`, `**/*.tsx`, `**/*.py`, `**/*.json`, `**/*.yml`, `**/*.yaml`, `plans/**`).

## Rationale
AI coding agents drift quickly on multi-layer monorepos when code is generated without an approved plan or when bugs are patched blindly. This rule enforces the verified workflow in `./AGENTS.md`.

## Mandatory Rules
1. **Plan before editing code:** For any new feature or milestone touching code, first produce a concise written plan (target files, API/type contracts, acceptance criteria, and out-of-scope boundaries) and get developer approval before creating or editing source files.
2. **Verify against source, never guess:** Before citing any endpoint, port, dependency, or type, read the actual file (e.g., `.devcontainer/devcontainer.json`, `package.json`, `routes.py`, or Swagger `/docs`). Mark anything unexecuted as unverified.
3. **Root-cause diagnosis before bug fixes:** When a bug is reported, provide a read-only root-cause analysis first without modifying files; apply a surgical fix only after the diagnosis is confirmed.
4. **Feature branches & Conventional Commits:** Never commit directly to `main`. Use one dedicated feature branch per milestone (e.g., `feature/agent-memory-bank`, `feature/corporate-website`) and Conventional Commit prefixes (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).
5. **No external Git actions without explicit approval:** Never run `git push`, create a PR, or merge without explicit developer confirmation.
