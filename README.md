# Qaidy Rasyid Hidayat Portfolio

Single-page static portfolio for Qaidy Rasyid Hidayat, building full-stack websites and clean systems. Built with plain HTML, CSS, and JavaScript, following `DESIGN.md` and the antislop skill rules in `.opencode/skills/`.

## Run locally

No build step or package install is needed. Serve the folder over HTTP so `projects.json` can be fetched:

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

Opening `index.html` directly through `file://` will block the `projects.json` fetch in most browsers and show the directory error state with a working Try again button.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup, metadata, JSON-LD, all section content |
| `css/styles.css` | Design tokens, self-hosted fonts, components, responsive rules, reduced-motion handling |
| `js/app.js` | Mobile menu, teaching photo galleries, scroll reveals, project directory fetch/search/filter/states |
| `data/projects.json` | 18 GitHub project entries (category, language, tags, description, repo URL, optional demo URL) |
| `assets/` | CV PDF, fonts, logo mark, teaching photos, project screenshot |
| `DESIGN.md` | Required design direction and tokens |
| `DESIGN_NOTES.md` | Design Read, dials, one-line reasons for major visual choices, content sources, QA summary |

## Content sources

- **Branding**: "Building full-stack websites & clean systems." supplied by Qaidy for this page; applied to the title, meta and Open Graph tags, JSON-LD job title, hero heading, spotlight, and footer.
- **CV**: `assets/cv/Qaidy_Rasyid_Hidayat.pdf`. Source for name, role, location, contact details, education, the teaching roles at SMPIT Persada Bhakti, SMPIT Cikal Harapan, and SMAN 3 Yogyakarta, plus the credential list.
- **GitHub**: `https://github.com/Qaidy?tab=repositories`. Source for the 18 project repositories (the profile repo `Qaidy` is excluded) and the GitHub quick fact. Descriptions were checked against each repository README or file tree; the payroll repository's fork parent was confirmed through the GitHub API.
- **LinkedIn**: `https://www.linkedin.com/in/qaidy-rasyid-810633376/`. Linked from the certificates, contact, and footer areas and included in JSON-LD. The profile page returned HTTP 999 to automated requests, so its content could not be scraped directly. The six certificates shown come from the CV credential list, with the LinkedIn profile linked for verification.

No statistics, testimonials, client names, or project outcomes were invented.

## Asset provenance

- `assets/cv/Qaidy_Rasyid_Hidayat.pdf`: the supplied CV.
- `assets/teaching/*.jpg`: 12 real teaching photos exported at 800px (`-sm`) and 1600px (`-lg`) for responsive `srcset`.
- `assets/projects/lk67.jpg`: screenshot of the LK67 live demo (`lk67.vercel.app`), used as the Open Graph preview image.
- `assets/fonts/*.woff2`: self-hosted variable WOFF2 files for Mona Sans (display) and Inter (body), both under the SIL Open Font License. No Google Fonts or other third-party runtime requests.
- `assets/icon.svg`: the site's Q monogram logo mark.

No certificate badge images or profile photos were fabricated. Certificates are presented as a typographic list.

## Project directory states

`js/app.js` fetches `data/projects.json` and renders the list. The four non-happy states are implemented and testable:

- **Loading**: status text, `aria-busy="true"`, four skeleton rows hidden from assistive tech.
- **Error**: fetch failure shows a message naming `projects.json` and a Try again button that retries the fetch.
- **Empty dataset**: an empty array shows a message and a Reload projects button.
- **No match**: search and filters with zero results show the active query and category, with a Clear search and filters button that resets controls and returns focus to the search field.

## Editing projects

Add or edit entries in `data/projects.json`:

```json
{
  "id": "example",
  "name": "Example",
  "category": "web",
  "language": "JavaScript",
  "tags": ["JavaScript"],
  "description": "What the project actually does.",
  "repo": "https://github.com/Qaidy/example",
  "demo": "https://example.com"
}
```

`category` must be one of `web`, `mobile`, `laravel`, or `other`. Omit `demo` when there is no live demo. Filter counts and status text update from the fetched data.

## Verification

- Playwright browser checks (Chromium headless, served over local HTTP): 54/54 checks passed. Covered metadata and JSON-LD branding (title, meta description, Open Graph, hero H1, spotlight, footer, and job title), 18 repository rows with h3 headings, search and category filters, loading/error/empty/no-match states with retry, reload, clear, and focus behavior, one H1 with no skipped heading levels, in-page links resolving, no console/page/request errors, all images sized and loaded, gallery thumbnail swaps, mobile menu open/Escape/focus/link close, keyboard skip link, reduced-motion behavior, and zero horizontal overflow at widths 320 to 1920.
- Contrast checks: minimum 6.12:1 for black on the contact gradient (`#d44df0`) and 6.82:1 on the hero gradient (`#ff5577`); muted `#999999` on `#090909` is 6.99:1 and white on `#090909` is 19.91:1.
- No em dash characters in `index.html`, `app.js`, `styles.css`, `README.md`, or `DESIGN_NOTES.md`.
