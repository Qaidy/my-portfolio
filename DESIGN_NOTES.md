# Design Notes

## Design Read

A personal portfolio for recruiters, clients, and collaborators, treated as a working artboard. The visitor should quickly answer three questions: what Qaidy builds, what his experience is, and how to reach him. The visual language follows `DESIGN.md`: pure black canvas, charcoal surfaces, white display type with tight negative tracking, and a single signal blue reserved for links, focus, and selection.

Dials: **ENERGY 3 / RHYTHM 3 / MOTION 2**.

- ENERGY 3: oversized display headlines, two gradient spotlight panels, and real teaching photos, balanced by calm body copy and generous spacing.
- RHYTHM 3: section shapes vary deliberately. Hero split with spotlight panel, a searchable repository directory, alternating split and wide school features with galleries, a charcoal typographic certificate list, a compact toolkit strip, a gradient contact panel, and a minimal footer.
- MOTION 2: one restrained scroll reveal, 160ms hover and border transitions, and a soft gallery swap. All motion is removed under `prefers-reduced-motion: reduce`.

## Purpose-Gate reasons (one line each)

- **R-01 Gradients**: two gradient spotlight panels only (hero orange to coral, contact magenta to coral), matching the `DESIGN.md` showcase-tile brand language and separating the two highest-intent moments from charcoal content. No gradient text, buttons, or page background.

- **R-04 Icons**: the only icons are the Q monogram, the mobile menu glyph, and text-link underlines. No icon library, sparkles, stars, or decorative emoji.
- **R-06 Typography**: Mona Sans for display with tight negative tracking echoes the `DESIGN.md` GT Walsheim poster voice; Inter Variable with OpenType variants carries body copy. No monospace headings and no wide-tracked uppercase labels.
- **R-07 Background patterns**: none. Surfaces are flat `#090909`, `#141414`, and `#1c1c1c`; no grid, dots, or noise.
- **R-08 Arrows**: no arrow glyphs on buttons. Buttons use plain verb-plus-object text.
- **R-09 Capsule badges**: pill shapes are used only for buttons, which are real controls. No status badges, eyebrow capsules, or labels repeating the H1.
- **R-10 Glassmorphism**: none.
- **R-12 Shadows**: one shadow, on the hero spotlight panel, to lift it off the artboard photo. No shadow on cards, buttons, or text.
- **R-13 Glow**: none. Focus rings use a solid outline; only the contact button on a gradient gets a white halo to stay visible.
- **R-14 Feature cards**: none. Experience entries alternate split and wide editorial layouts instead of a repeated card grid.
- **R-19 Animation**: scroll reveal communicates section arrival only, matching MOTION 2; no floating, bouncing, scaling, or looping motion.
- **R-22 Illustrations**: none. Every image is a real teaching photo or the Q mark.

## One-line reasons for major visual choices (R-31)

- **Canvas `#090909` and dark-only theme**: required by `DESIGN.md` brand identity and stated in the page's `color-scheme` meta; no light mode is offered or implied.
- **Charcoal surfaces `#141414` and `#1c1c1c`**: separate directory controls, chips, and panels without raising overall brightness.
- **Signal blue `#0099ff`**: reserved for links, focus rings, and text selection, so interactive affordances stay unambiguous.
- **White pill primary CTAs**: mirror the `DESIGN.md` CTA language and mark the next step in each section.
- **Charcoal secondary pills**: secondary actions like Download CV stay present without competing with white primary buttons.
- **Tight negative display tracking**: gives headlines the poster-like density described in `DESIGN.md`.
- **Alternating split and wide school layouts**: keeps a long single page from becoming a uniform stack of cards.
- **Typographic certificate list**: badges were not available as real images, so credentials are listed honestly by name, issuer, and year with no fabricated badge art.
- **Gallery thumbnail strip**: lets visitors inspect all four real photos per school without leaving the page or loading a modal.
- **Hero stack spotlight**: states the full-stack and clean-systems focus next to real tools on the first screen while keeping the gradient spotlight motif.
- **Search and filter directory**: makes 18 repositories scannable in one place and demonstrates real loading, empty, no-match, and error states.

## Content sources

- **Branding**: "Building full-stack websites & clean systems." supplied by Qaidy for this page; applied to the title, meta and Open Graph tags, JSON-LD job title, hero heading, spotlight, and footer.
- **CV (`assets/cv/Qaidy_Rasyid_Hidayat.pdf`)**: identity, role, location, contact details, education, three teaching roles, and the six credentials.
- **GitHub (`github.com/Qaidy`)**: repository count for the quick fact, plus the repository list, languages, tags, live demo URLs, and descriptions audited against each repository's README or file tree for the directory. The featured project cards were removed on request.
- **LinkedIn (`linkedin.com/in/qaidy-rasyid-810633376`)**: linked as a contact and verification profile. Automated access returned HTTP 999, so the certificate list is taken from the CV and the page does not claim to display scraped LinkedIn data.

## Honest omissions

- No headshot, logo client bar, testimonials, statistics, or outcome claims were invented.
- No certificate badge images are shown because none were supplied.
- The LinkedIn profile URL is provided as a link; the six certificates are sourced from the CV.
- Contact copy asks visitors to email or message on WhatsApp; it does not claim availability for hire, which the sources do not state.

## Interaction model

- Skip link first in tab order, visible on focus.
- Mobile menu: button with `aria-expanded`, Escape closes and returns focus, link click closes, resizing to desktop resets state.
- Project directory: fetches `projects.json`; loading skeletons, error with retry, empty dataset with reload, no-match with clear-and-focus.
- Filters: `aria-pressed` toggle buttons inside a labelled group; counts derive from fetched data.
- Galleries: four real buttons per school with `aria-pressed`, swapping source, srcset, alt, caption, and portrait class.
- Contact: real `mailto:`, `tel:`, and WhatsApp links; the CV downloads from a local file.
- Reduced motion: disables smooth scroll, scroll reveals, and transitions.

## Accessibility

- Contrast checked with the antislop contrast script: minimum 6.12:1 for black text on the contact gradient (`#d44df0`) and 6.82:1 on the hero gradient (`#ff5577`); muted `#999999` on `#090909` is 6.99:1.
- Playwright verification after the branding update, with the featured project cards removed and the repository directory kept: 54/54 checks passed, including title, meta, Open Graph, hero H1, spotlight, footer, and JSON-LD branding, 18 rendered repository rows, search and filter states, no console errors, responsive widths 320 to 1920 with no horizontal overflow, keyboard skip link and mobile menu, gallery swaps, and reduced motion.
- All interactive controls have hover and active states, visible 2px outlines (3px black plus white halo on gradients), and at least 44px touch height on mobile.
- Headings form one H1 followed by a non-skipping outline; landmarks are banner, main, footer, and labelled navigation.
- Images carry dimensions and meaningful alt text (decorative icons use empty alt); the hero image is eager with `fetchpriority="high"` and preloaded, while below-fold images are lazy.
