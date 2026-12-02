---
description: "Applies whenever generating Nexova Solutions copy, domain models, prompts, specs, RAG content, or UI/API features involving Nexova departments, pricing, SLAs, candidate screening, or customer support."
globs: ["uis/**", "services/**", "agents/**", "data/**", "plans/**", "docs/**"]
alwaysApply: false
---
# Rule · Nexova Solutions Domain & Compliance Guardrails

**Scope:** File-pattern & Agent-requested (`uis/**`, `services/**`, `agents/**`, `data/**`, `plans/**`, `docs/**` — and whenever drafting Nexova product features or domain copy).

## Rationale
Nexova Solutions operates in EU/Spain (Valencia HQ) and Miami under concrete B2B SLAs, published commercial pricing, and strict GDPR constraints documented in `./BRIEFING.md`, `./company-choice.md`, and `./memory-bank/productContext.md`. Generic HR filler or invented business terms fail milestone reviews and violate compliance rules.

## Mandatory Rules
1. **Anchor every business fact to `./BRIEFING.md`:**
   - Use real company details (Valencia HQ + Miami office, 120 employees, ~$8M annual revenue, 3 service lines: Headhunting, Outsourced Support, Corporate Training) and real department owners (Laura Mendoza, Javier Almeida, Elena Vargas, Roberto Díaz, Carmen Ruiz, Patricia Solís, Sergio Molina).
   - Never fabricate unpublished discounts, guaranteed hiring timelines, or custom >15-person training prices.
2. **Respect documented SLAs & escalation triggers:**
   - Recruitment averages: Executive 8 weeks (3 candidates, **escalate to Javier Almeida at week 4** if 0 qualified candidates), Managerial 6 weeks (3–4 candidates), Technical 5 weeks (3 candidates).
   - Outsourced support: committed **24-hour resolution SLA** (current baseline 48h); Tier-1 chatbot target 40% automated resolution.
   - Headhunting fee: 22% gross annual salary, 30/30/40 billing schedule, 6-month replacement guarantee.
3. **Enforce Human-in-the-Loop (HITL) on candidate & client actions:**
   - AI screening or support features must **never** auto-reject a candidate or send external emails automatically without explicit human confirmation.
4. **Enforce GDPR & anti-bias constraints:**
   - Candidate scoring, matching, and RAG queries must never score or filter on protected personal attributes (age, gender, photograph, nationality, marital status) and must always return an explainable rationale for each score.
