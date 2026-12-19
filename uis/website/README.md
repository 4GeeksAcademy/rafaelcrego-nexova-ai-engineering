# Nexova — Public Corporate Website (`uis/website/`)

Static public-facing website and talent registration form for **Nexova** built for **Milestone 1 (C02 — Web UI Fundamentals with Tailwind)** inside `4GeeksAcademy/rafaelcrego-nexova-ai-engineering`.

## Files
- `index.html` — Semantic HTML5 landing page styled exclusively with Tailwind CSS v4 CDN (`@tailwindcss/browser@4`, zero custom CSS), exact section order from the Milestone 1 briefing (`Header` → `Hero` → `Services` → `Why Nexova` → `Contact` → `Footer`), official contact info (`contacto@nexova.com`, `+34 960 123 456`, `+1 305 555 0191`), and Schema.org JSON-LD (`Organization`).
- `application.html` — Accessible **Talent Registration Form** for active/passive candidates with all 11 fields from the Milestone 1 briefing, `<fieldset>`/`<legend>`, `<label for>`, visible company inquiry restriction banner, live character counter, submit button, and secondary Clear Form button.
- `validation.js` — Vanilla ES6 real-time validation (`input`/`blur`/`change`/`submit`) implementing all domain rules, exact literal error messages, exact simulated success message, accessible focus/banner handling, and full Clear Form reset.
- `BRIEFING.md` — Official Milestone 1 briefing, copied unmodified from the 4Geeks syllabus. It is the source of every text, field and message on this site. The root `BRIEFING.md` is the general company briefing from Milestone 0 and stays untouched.
- `assets/*.svg` — Lightweight local SVG assets (`nexova-logo.svg`, `nexova-hero.svg`, `nexova-offices.svg`) with fixed `width`/`height` for zero layout shift (CLS = 0).

## Run Locally or in GitHub Codespaces (Port 3000)
From the repository root (keeping root `BRIEFING.md` untouched):
```bash
npx http-server uis/website -p 3000 -a 0.0.0.0
```
In GitHub Codespaces, open the **Ports** tab, set port **3000** visibility to **Public**, open the preview URL, and audit performance with PageSpeed Insights (or Chrome DevTools Lighthouse, target ≥ 80 / ideal > 90).
