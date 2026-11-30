# Code 4 Hood Staff Hub

Internal staff resource portal: one place for tools, forms, documents, calendars, announcements and reporting resources.

**Status: Prototype v0.1 (Nov 27, 2026). Demonstration data only.** All people are fictional, all events and announcements are examples, and organization links are marked *Pending* until confirmed. Demo forms validate but never send or store anything.

## Run locally

No install or build step.

- Double-click `index.html`, or
- VS Code: Live Server extension > right-click `index.html` > Open with Live Server, or
- Terminal: `python3 -m http.server 8000`, then open http://localhost:8000

## Features

| Section | What it does | Prototype vs production |
|---|---|---|
| Overview | Greeting, date, quick access (or your favorites), announcements, upcoming events, deadlines, recently opened, help | Live content replaces demo data |
| My Applications | 20 resources with search, category filter, favorites, access and owner info | Links confirmed per resource |
| Time & Pay | Timekeeping and payroll links, schedule, contact | Links to existing systems only. No pay data, ever |
| Forms & Requests | 8 request types with validated demo forms | Each links to an approved Google Form |
| Documents & Policies | Searchable table with category and access filters | Links to Google Drive. Nothing re-hosted |
| Calendar & Events | Month view, type filter, day detail | Link or embed approved Google Calendars |
| Announcements | Priority-tagged updates | Edited in `js/data/announcements.js` |
| Reporting & Analytics | Six programs, tools and templates | Links to access-controlled reporting files |
| Staff Directory | Search by name or responsibility | Real entries only with authorization |
| Onboarding | Checklist with progress, saved on the device | Content confirmed by leadership |
| Help & Support | FAQ, support contact, security reminders | Real support process |
| Global search | Searches apps, forms, documents, people and FAQ. Press `/` to focus | Same |
| Dark mode | Toggle in the top bar, remembered on the device | Same |

## Structure

```
c4h-staff-hub/
  index.html            App shell: sidebar, top bar, modal, toast
  css/styles.css        Styles. Brand colors at the top (light and dark)
  js/config.js          Names, demo mode, support email
  js/data/              CONTENT: edit these to update the hub
    resources.js        Application and resource inventory
    announcements.js    Announcements
    events.js           Calendar events and deadlines
    documents.js        Document and policy directory
    forms.js            Request forms and their fields
    staff.js            Directory (fictional in prototype)
    reporting.js        Reporting programs and tools
    help.js             FAQ and onboarding checklist
  js/icons.js           Inline SVG icons
  js/store.js           Browser-only storage (favorites, recent, checklist, theme)
  js/components.js      Reusable cards, rows and panels
  js/pages.js           Page views
  js/app.js             Navigation, router, search, modal
  docs/
    demo-script.md               5-minute demo for leadership
    maintenance-guide.md         How staff update content
    deployment-guide.md          GitHub Pages demo and secure production hosting
    resource-inventory-template.csv  Columns for a Google Sheet inventory
```

## Security model

- The hub is a **directory of links**. Each linked system keeps its own login and permissions. No single sign-on.
- No passwords, tokens, pay data, personal data, participant data or private share links in this code.
- Favorites, recent items, checklist progress and theme are stored only in the user's own browser.
- A login screen added to a static site would **not** provide security. Production must be hosted behind real access control (see `docs/deployment-guide.md`).
- The GitHub Pages demo is public. Use fictional data only there.
