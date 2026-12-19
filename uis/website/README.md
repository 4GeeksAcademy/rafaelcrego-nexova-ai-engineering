# Nexova public website

A landing page that explains what Nexova does, and a form for professionals who want to join its talent pool. Built for Milestone 1.

Until now candidates sent their CV by email, each one in a different way. The form asks everyone for the same eleven things, so the selection team can compare them. It is a first version: the data is checked but not sent anywhere.

## Run it

From the root of the repository:

```bash
npx http-server uis/website -p 3000 -a 0.0.0.0
```

In GitHub Codespaces, open the **Ports** tab and set port 3000 to **Public** to share it.

## Files

- `index.html`: landing page, with the company data for search engines (Schema.org).
- `application.html`: the registration form.
- `validation.js`: checks the form and shows the messages.
- `assets/`: logo and two illustrations.
- `BRIEFING.md`: the official briefing for this milestone, unmodified. Texts, fields and messages come from it. The `BRIEFING.md` in the root is the general one for the company.

The reasons behind each decision are in [the plan](../../plans/plan-milestone-1-website.md).

## Limits

- The styles come from the Tailwind CDN, so the page needs an internet connection.
- The site is only in English.
