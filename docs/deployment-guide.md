# Deployment Guide

## 1. Prototype demo on GitHub Pages (public, fictional data only)

```bash
cd c4h-staff-hub
git init
git add .
git commit -m "Staff Hub prototype v0.1"
git branch -M main
git remote add origin https://github.com/<your-account>/c4h-staff-hub.git
git push -u origin main
```

Then on GitHub: Settings > Pages > Source: Deploy from a branch > `main` / root > Save. The site appears at `https://<your-account>.github.io/c4h-staff-hub/` within a minute or two.

**GitHub Pages is public.** Anyone with the URL can view it. Never add real links to internal documents, staff contacts, or anything not meant for the public.

## 2. Production: recommended options

| Option | Access control | Effort | Maintenance | Recommendation |
|---|---|---|---|---|
| **A. Google Sites, restricted to the organization's Google Workspace domain** | Real, managed by Google accounts | Low | Very low: staff edit in a visual editor | **Recommended if Code 4 Hood uses Google Workspace** |
| B. This custom site on SiteGround behind password protection (Site Tools > Security > Protected URLs) | Shared password (basic) | Low | Low, but edits need someone comfortable with files | Acceptable interim option |
| C. This custom site behind Cloudflare Access or Google Identity-Aware Proxy | Real, per-user Google sign-in | Medium | Medium | Good if the custom design must be kept |
| D. Next.js app with authentication | Real | High | High | Not justified for a link portal at this size |

### Option A steps (Google Sites)

1. Create a new Google Site from the Code 4 Hood Workspace account.
2. Pages: Overview, Applications, Time & Pay, Forms, Documents, Calendar, Reporting, Help. Mirror the prototype's sections.
3. Insert approved Google Forms, Google Calendars and Drive folders with the built-in Insert panel.
4. Share > Publish settings > restrict viewers to the organization domain.
5. Use the prototype as the design and content reference, and the resource inventory sheet as the source of links.

### Option B steps (SiteGround)

1. Set `demoMode: false` in `js/config.js` and replace demo data with approved content.
2. Upload the folder contents to e.g. `public_html/staff/` with File Manager or SFTP.
3. Site Tools > Security > Protected URLs > protect `/staff` with a password shared only with staff.
4. Keep `noindex, nofollow` in `index.html`.
5. Change the password when someone leaves the organization.

## 3. Deploying updates

- GitHub Pages: commit and push; the site updates automatically.
- SiteGround: upload only the changed files (usually something in `js/data/`).
- Google Sites: edit, then click Publish.
