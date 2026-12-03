---
name: nexova-feature-spec
description: "Activates when the developer asks to specify, plan, or design a new feature, page, service, or milestone for Nexova Solutions before writing code. Produces a verified, EARS-based feature specification grounded in BRIEFING.md, memory-bank/, and canonical monorepo paths."
---
# Skill · Nexova Feature Specification (`nexova-feature-spec`)

## Single Objective
Transform a Nexova Solutions department need or milestone brief into a single, self-contained, verifiable feature specification (`plans/spec-<slug>.md`) grounded in `./BRIEFING.md`, `./memory-bank/`, and the monorepo's canonical layer paths — **without modifying any application code**.

## Documented Inputs
Before drafting the specification, the agent MUST gather and inspect:
1. **User request / milestone brief:** The requested feature, target department (e.g., Recruitment Operations, Corporate Training, Marketing, Support), or milestone goal.
2. **Company context:** `./BRIEFING.md` and `./memory-bank/projectbrief.md` + `./memory-bank/productContext.md` (to verify real metrics, SLAs, pricing, and GDPR/HITL constraints).
3. **Technical context:** `./memory-bank/techContext.md` and `./memory-bank/progress.md` (to verify canonical target paths and what already exists in the monorepo).
4. **Target layer folder README (if applicable):** e.g., `./uis/README.md`, `./services/README.md`, `./agents/README.md`, or existing code in the target folder.

## Execution Workflow
1. **Verify Context & Target Path:** Confirm which canonical monorepo layer owns the feature (`./uis/website`, `./uis/backoffice`, `./services/<name>`, `./agents/<name>`, or `./data/pipelines/`). Reject or flag any request that proposes a non-canonical parallel folder.
2. **Surface Ambiguities First:** If the request leaves critical business, UX, or contract decisions open (missing data sources, unstated empty states, unclear SLA/GDPR boundaries, or undefined route paths), list **at most 5 targeted clarifying questions** with recommended defaults before finalizing the spec.
3. **Draft the Specification (`plans/spec-<slug>.md`)** using strictly these 6 sections:
   - **1. Objective & Nexova Business Context:** Problem solved, target department/owner from `./BRIEFING.md`, and primary user persona.
   - **2. Canonical Target Paths & Architecture:** Exact monorepo folder(s) and files to create/touch, citing `./memory-bank/techContext.md`.
   - **3. Functional Behavior & Data Contracts:** Inputs, outputs, routes/endpoints (verified against real code or marked as new contracts), and UI/service states (loading, empty, error, success).
   - **4. Acceptance Criteria (EARS format):** At least 4 objective, pass/fail criteria using `When / While / If ..., the system shall ...` syntax.
   - **5. Restrictions, Invariants & Edge Cases:** Explicit **Out of Scope** list, Nexova domain invariants (SLAs, pricing accuracy, GDPR anti-bias, HITL approval before external actions), and at least 3 concrete edge cases.
   - **6. Verification Plan:** Concrete manual checks and automated commands (`pnpm`, `uv`/`pytest`, `tsc --noEmit`) required to prove completion.
4. **Wait for Developer Sign-Off:** Present the draft specification and stop. Do **not** implement code until the developer explicitly approves the spec.

## Explicit & Verifiable Acceptance Criteria
A specification produced by this skill is considered **DONE** only when ALL 7 checks pass:
- [ ] **Ground truth verified:** Every Nexova department, metric, SLA, or policy cited matches `./BRIEFING.md` and `./memory-bank/productContext.md` (zero invented company data).
- [ ] **Canonical path compliance:** Target files sit strictly inside `./uis/website`, `./uis/backoffice`, `./services/<name>`, `./agents/<name>`, or `./data/` (zero invented parallel app folders).
- [ ] **EARS criteria present:** At least 4 acceptance criteria follow verifiable EARS phrasing (`When` / `While` / `If` → `the system shall`).
- [ ] **Explicit scope boundary:** An **Out of Scope** section explicitly lists what the agent must NOT build or alter.
- [ ] **Edge cases covered:** At least 3 concrete edge cases (including empty state and invalid input/error handling) define exact expected behavior.
- [ ] **Compliance guardrails checked:** If the feature touches candidates, employees, or client communications, GDPR anti-bias and HITL confirmation rules are explicitly stated.
- [ ] **Zero premature code edits:** `git status` confirms no application source code under `./uis/`, `./services/`, or `./agents/` was created or modified while running this skill.
