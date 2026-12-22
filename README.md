# Emberfield Coaching Institute: website

The public marketing site for Emberfield Coaching Institute and the Certified Life Coach (CLC) credential. It's plain HTML and CSS, plus two small scripts, with no build step, served by GitHub Pages.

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
{ "id": "ECI-2027-0002", "name": "Jane Doe", "showName": true,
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
3. Remove the sample record (`ECI-2027-0001`, "Test Coach") from `data/coaches.json`.
4. Put the real Payhip links in.

## Look

The design comes from the name: a field at dusk with embers still glowing in it.

- **Colors:** plum `#3b1a36`, marigold `#ffbe4a`, ember red `#c9360f`, and white. The full set is at the top of `styles.css`.
- **Ember field:** the home page shows 38 embers, one for each hour of the program (18 of course work, 20 of practice). The generator draws the field from the measured hours.
- **Logo:** seven coals with the middle one lit. `favicon.svg` is the square version.
- **Script:** `site.js` runs the phone menu and brightens embers near the pointer. The site still works without it.

## Fonts

The site uses Sansita for headings and Alegreya Sans for text, both under the SIL Open Font License. They are hosted in `fonts/`, so the site loads nothing from other servers.
