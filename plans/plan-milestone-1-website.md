# Plan: Milestone 1, public website

- **Branch:** `feature/nexova-public-website` (PR #2)
- **Written:** 2026-12-19, after the site was built. It records the scope, the decisions and the checks in one place. It is not the original plan: none was saved before coding.
- **Source:** [`uis/website/BRIEFING.md`](../uis/website/BRIEFING.md)

## Objective

Give Nexova a professional public website and replace CVs sent by email with a structured form. The department is Marketing and Communications, led by Carmen Ruiz. The users are professionals looking for a job, actively or not.

## Files

| File | Purpose |
| --- | --- |
| `uis/website/index.html` | Landing page: header, hero, services, why Nexova, contact, footer |
| `uis/website/application.html` | Talent registration form, 11 fields |
| `uis/website/validation.js` | Validation and messages |
| `uis/website/assets/*.svg` | Logo and two illustrations |

## Acceptance criteria

1. When a required field is left empty or wrong, the system shall show the message from the briefing next to that field.
2. When the user corrects a field that has an error, the system shall check it again on every change.
3. If any field is invalid on submit, the system shall block the submission and move the focus to the first error.
4. When every field is valid, the system shall show the success message from the briefing. Nothing is sent.
5. When the user presses Clear form, the system shall remove values, errors and messages.
6. While the screen is between 320 and 1440 px wide, the system shall not scroll sideways.
7. The performance score in Lighthouse or PageSpeed shall be 80 or more.

## Decisions

| Decision | Reason |
| --- | --- |
| English as the only language | The briefing asks for one base language. A second one is optional. |
| Tailwind from its CDN, no build step | The site is three static files. The cost is that styles need an internet connection. |
| No form library | The rules are few and the briefing sets the exact messages. |
| A field is checked when the user leaves it, then on every change | Showing errors while someone is still typing the first time is annoying. |
| Pending checks wait until the mouse button is released | An error message appearing mid-click moved the form and the click was lost. |
| Decimals are accepted in years of experience | The briefing only asks for a number between 0 and 50. |
| The notice for companies is always visible | The briefing asks for a visible message. Guessing from the comments gave false positives. |

## Edge cases

- Names with accents, commas or parentheses.
- Phone numbers with dots or double spaces.
- Exactly 500 characters in the comments, and 501.
- 0 and 50 years of experience, and values just outside.

## Out of scope

Backend, storing the data, sending emails, a second language and `uis/backoffice`.

## Verification

Results are in PR #2 and in `docs/milestone-1-lighthouse*.png`.
