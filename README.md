# Steady Ground Coaching Institute: website

The public marketing site for Steady Ground Coaching Institute and the Certified Life Coach (CLC) credential. It's plain HTML and CSS with no build step, served by GitHub Pages.

The course, exam, and business plan are **not** here. They live in a separate private repository. Never copy the final exam, the reviewer guide, quiz answers, or module lessons into this repository.

**Temporary address:** https://sgi.twinskeletons.com. The site is being built here before it moves to its own domain.

## Pages

| Path | Page |
|---|---|
| `/` | Home |
| `/program/` | How the program works and the CLC requirements |
| `/curriculum/` | The 13 modules |
| `/pricing/` | Price, what's included, and Enroll buttons |
| `/standards/` | CLC standards, code of ethics, complaints process |
| `/verify/` | Verify a Coach search (reads `data/coaches.json`) |
| `/free-course/` | Free mini-course signup |
| `/faq/` | Questions |
| `/terms/`, `/privacy/`, `/refunds/` | Policies |

## Adding a graduate to Verify a Coach

Add one entry to `data/coaches.json`:

```json
{ "id": "SGCI-2027-0002", "name": "Jane Doe", "showName": true,
  "earned": "2027-03-01", "activeThrough": "2029-03-01", "status": "Active" }
```

- `status` is one of `Active`, `Lapsed`, `Suspended`, or `Revoked`.
- Set `showName` to `false` if the graduate asked to be listed by ID only.
- Dates use the format `YYYY-MM-DD`.

## Placeholders to fill in

- **Payhip checkout links:** in `pricing/index.html` and `free-course/index.html`. Search for `PAYHIP LINK`.
- **Contact email:** currently jim@twinskeletons.com on every page.

## Moving to the permanent domain

1. Change `CNAME` to the new domain, and add its DNS record.
2. Remove `<meta name="robots" content="noindex, nofollow">` from every page.
3. Remove the sample record (`SGCI-2027-0001`, "Test Coach") from `data/coaches.json`.
4. Put the real Payhip links in.

## Fonts

The site uses Young Serif and Public Sans, both under the SIL Open Font License. They are hosted in `fonts/`, so the site loads nothing from other servers.
