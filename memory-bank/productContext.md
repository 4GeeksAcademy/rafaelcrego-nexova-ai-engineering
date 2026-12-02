# Product Context — Nexova Solutions Domain Rules & Guardrails

> Grounded strictly in `./BRIEFING.md` and `./company-choice.md`. Any pricing, SLA, or policy figure surfaced in UI copy, prompts, RAG documents, or agent outputs must match these facts.

## 1. Service Lines & Commercial Parameters

### A. Executive & Mid-Management Headhunting
- **Standard Fee:** 22% of the hired candidate's gross annual salary.
- **Billing Schedule:** 30% at search kick-off / 30% upon presenting the final shortlist / 40% upon hire. *(Non-negotiable for new clients; only clients with >2 years relationship may request alternative schedules, subject to Finance approval).*
- **Discount Rule:** No discount below 22% without Sales leadership approval.
- **Guarantee:** Free 6-month replacement guarantee if the candidate leaves for causes attributable to the selection process; includes reference verification.
- **Shortlist Re-run:** One additional search round at no cost if no initial shortlist candidate is acceptable and the client provides specific rejection feedback.
- **Conflict of Interest Policy:** Never run simultaneous competing searches for two direct competitors in the same selection process; prior work with competitors is disclosed transparently.

### B. Outsourced Customer Support
- **Pricing:** $1,800–$2,400 USD/month per dedicated agent (varies by specialization and language); recruiting and agent turnover costs are included.
- **Minimum Terms:** Minimum team size of 5 agents; 6-month minimum contract (early cancellation penalty = 1 month's fee).
- **Operational Target:** Committed **24-hour resolution SLA** (currently averaging 48 hours). First-line RAG support chatbot target: resolve **40%** of Tier-1 inquiries without human intervention.

### C. Corporate Training (Soft Skills & Leadership)
- **Formats:** 4-, 8-, or 12-week programs (in-person, virtual, or hybrid), including initial diagnosis, live sessions, and completion certificate.
- **Published Pricing (groups up to 15 learners):**
  - 4-week program: from **$3,500 USD**
  - 8-week program: from **$6,200 USD**
  - 12-week program: from **$8,900 USD**
- **Large Groups (>15 learners):** Custom quote required (no fixed published rate).

## 2. Recruitment Delivery SLAs & Escalations
| Search Profile | Target Average Time | Shortlist Size | Escalation Trigger |
|---|---|---|---|
| Executive (C-level, VP) | 8 weeks | 3 candidates | Escalate to **Javier Almeida** & notify client proactively with an action plan if **0 qualified candidates after 4 weeks** |
| Managerial (Director, Manager) | 6 weeks | 3–4 candidates | Track against 6-week baseline |
| Technical Specialist | 5 weeks | 3 candidates | Track against 5-week baseline |

*(Delivery timelines are averages based on past successful searches, not strict contractual guarantees unless written in the client contract; excluded for overly restrictive single-city geographic requirements.)*

## 3. Target User Personas
1. **External Visitors & B2B Prospects (`./uis/website`):** HR directors, founders, and COOs at mid-sized tech/retail/finance companies evaluating headhunting, support outsourcing, or training programs.
2. **Internal Nexova Teams (`./uis/backoffice`):**
   - Recruitment consultants & Javier Almeida (screening pipeline, candidate RAG, SLA tracking).
   - Corporate training coordinators & Elena Vargas (catalog, enrollments, learner progress).
   - Support agents & Roberto Díaz (knowledge base, real-time SLA/backlog dashboard, ticket sentiment).
   - Sales reps & account managers (pipeline, outreach sequences, stale-deal alerts).
   - Internal HR (Patricia Solís) & CEO Laura Mendoza (unified KPI dashboard, automated executive briefs).

## 4. Non-Negotiable AI & Compliance Guardrails
- **Human-in-the-Loop (HITL):** AI agents **never** auto-reject a candidate or send external candidate/client emails automatically without explicit human approval.
- **GDPR & Anti-Bias (EU / Valencia HQ):** Candidate screening and ranking logic must exclude protected personal attributes (age, gender, photograph, nationality, marital status) and provide an explainable justification for every score.
- **No Hallucinated Commercial Commitments:** Customer-facing chatbots and copy must never invent unpublished discounts, guaranteed hiring timelines, or custom large-group training prices.
