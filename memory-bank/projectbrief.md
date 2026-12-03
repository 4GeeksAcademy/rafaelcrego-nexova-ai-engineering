# Project Brief — Nexova Solutions AI Engineering Platform

> Source of truth: `./BRIEFING.md` and `./company-choice.md` (approved in Milestone 0).

## 1. Business Overview
**Nexova Solutions** is an HR consulting and talent-acquisition firm founded in 2011, headquartered in **Valencia, Spain**, with an expansion office in **Miami, Florida**.
- **Size & Scale:** 120 employees; ~$8M USD annual revenue.
- **Target Clients:** Mid-sized B2B companies primarily across **technology, retail, and financial services** that outsource part or all of their talent acquisition, customer support teams, or leadership training.
- **Three Core Service Lines:**
  1. **Executive & Mid-Management Headhunting** (core revenue engine).
  2. **Outsourced Customer Support Teams** for tech, retail, and finance clients.
  3. **Corporate Soft-Skills & Leadership Training** (4-, 8-, and 12-week programs).

## 2. Core Problem to Solve
Nexova has a 12-year reputation and deep candidate/client network, but **lacks the digital and AI infrastructure to operate at scale**. New AI-native competitors are threatening its margins and speed. Key quantified operational bottlenecks from `./BRIEFING.md`:

- **Recruitment Operations (Javier Almeida, 40 consultants):** 100% manual CV screening (30–80 CVs read manually per search), individual un-templated candidate emails, intuition-based matching, and zero real-time candidate status visibility for clients.
- **Outsourced Customer Support (Roberto Díaz, 30 agents):** No centralized knowledge base (relies on a shared Drive Word doc), **48-hour average resolution time vs. 24-hour committed SLA**, and zero real-time backlog visibility for supervisors.
- **Corporate Training (Elena Vargas, 12 staff):** Course catalog lives in a quarterly static PDF, enrollments run through a Google Form copied manually into spreadsheets, and every client receives the same generic proposal.
- **Sales & Business Development (18 staff: 6 account managers, 12 SDRs):** Manual LinkedIn prospecting exported to Excel; HubSpot CRM updated consistently by only ~40% of the team; deals lost due to forgotten follow-ups.
- **Marketing & Communications (Carmen Ruiz):** Legacy 2019 corporate website (slow, inaccessible, outdated positioning), manual content creation, no conversion attribution.
- **Internal HR (Patricia Solís, 4 staff):** Leave requests, onboarding, and bi-annual performance reviews handled via email, spreadsheets, and unreviewed Google Forms; no turnover or absenteeism KPIs.
- **Technology & Infrastructure (CTO Sergio Molina, 6 staff):** Disconnected tool patchwork (HubSpot, legacy Zendesk, Google Workspace, custom 2010s ATS, spreadsheets), zero centralized telemetry/logging, manual deployments.
- **Executive Leadership (CEO Laura Mendoza):** Weekly PDF reports built manually by every area manager (4–8 hours per manager/week), forcing strategic decisions on week-old data.

## 3. Program Objective
Over the 24-week AI Engineering transversal project, incrementally build the unified web surfaces, backend services, data pipelines, RAG systems, and AI agents inside this monorepo so Nexova can operate faster, at scale, and with real-time visibility—while keeping **AI at the core of the business value proposition**.

## 4. Strategic Focus (from `./company-choice.md`)
While the monorepo supports all Nexova departments over the full roadmap, primary portfolio emphasis is placed on:
1. **Recruitment Operations (Javier Almeida):** AI-assisted screening pipeline with explainable CV scoring/ranking, semantic RAG search over the candidate database, candidate status tracking, and SLA escalation alerts.
2. **Corporate Training (Elena Vargas):** Searchable online course catalog, client-profile-based program recommendations, learner progress portal, and training advisory assistant.
3. **Signature AI Agent Concept — Screening Agent:** Reads client job briefs, scores and ranks incoming CVs with two-line justifications and missing must-have lists, drafts status-update emails (human-approved before sending), and triggers escalation alerts to Javier Almeida when executive searches hit 4 weeks without a qualified candidate.
