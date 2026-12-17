# Visa Nexus Global – U.S. B1/B2 visa application form

Live at **https://b1b2form.visanexusglobal.com** (GitHub Pages, custom domain via a CNAME record in GoDaddy DNS).

## Files
| File | What it is |
|---|---|
| `index.html` | The page customers open: design, header, boarding-pass progress, icons |
| `form.js` | All questions, validation, review page and PDF creation |
| `logo.jpg` | Company logo shown in the header |
| `CNAME` | Tells GitHub Pages to serve the site at b1b2form.visanexusglobal.com |

## How it works
- Customers fill the form step by step; answers are kept in their own browser until they finish.
- At the end the page creates a PDF in the browser. Customers must send it to us on WhatsApp (+91 96761 92977) or email (info@visanexusglobal.com).
- A backup copy of each submission's answers is saved to the Supabase project "Visa Nexus Global Client Portal", table `ds160_submissions`.
  - The public form can only **add** rows; it cannot read, change or delete them (row-level security).
  - Staff/admins read backups in the Supabase dashboard → Table Editor → `ds160_submissions`.
  - A nightly job (`ds160-delete-after-30-days`, pg_cron) deletes rows older than 30 days.

## Making changes
1. Edit `index.html` / `form.js`.
2. When `form.js` changes, bump the `?v=` number on its `<script src="form.js?v=...">` tag in `index.html` so phones load the new version immediately.
3. Commit and push to `main`. GitHub Pages republishes within a minute or two.

Every change is committed here, so this repository is the backup and history of the form.
