# Maintenance Guide

Content lives in plain data files in `js/data/`. You only edit text between quotes. After saving, refresh the browser. If the page goes blank, a quote or comma is missing: press F12 and read the Console for the line number.

## Add a new resource (application, tool or link)

1. Open `js/data/resources.js`.
2. Copy an existing `{ ... },` line and paste it at the end of the list.
3. Give it a new unique `id` (next number, e.g. `R021`).
4. Fill in `name`, `category` (must match one in `HUB_CATEGORIES` at the bottom), `description`, `url`, `access`, `owner`.
5. Set `status: "Approved"` and `lastVerified: "YYYY-MM-DD"`.
6. Add `quick: true` to show it in Quick Access on the Overview.

## Update an existing link

Find the resource by name, replace the `url`, update `lastVerified`. Keep the `id` the same so people's favorites still work.

## Remove an outdated resource

Delete its whole `{ ... },` line. Check the commas between remaining lines.

## Update announcements

Edit `js/data/announcements.js`. Newest first. `priority` is `High`, `Normal` or `Info`. High items show a red badge in the sidebar. Remove items after they expire.

## Maintain the calendar

Edit `js/data/events.js`. Use `YYYY-MM-DD` dates and one of the listed `type` values. Past events drop off the Overview automatically. In production, prefer linking or embedding the approved Google Calendar so it maintains itself.

## Forms

To switch a demo form to a live Google Form, paste the form link into its `url` in `js/data/forms.js`. The button will then open the real form.

## Review access permissions (quarterly)

1. Go through each resource and document: is the `access` text still correct?
2. In each linked system (payroll, Drive, CMS), remove access for anyone who has left.
3. Update `lastVerified` dates.
4. If hosted with a shared password, rotate it after any staff departure.

## Resource inventory in Google Sheets (optional)

`docs/resource-inventory-template.csv` has the same columns as `resources.js`. Import it into a Google Sheet so non-technical staff can propose changes there; the maintainer then copies approved rows into `resources.js`. A later upgrade can load the published Sheet directly.

## Who to contact

Hub maintainer: to be confirmed at handoff.
