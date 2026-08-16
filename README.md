# Ankita Kolekar — Portfolio

A premium, hand-built portfolio site for **Ankita Kolekar** — Embedded &amp; Automotive
Software Engineer. Static HTML, CSS and vanilla JavaScript. No build step, no
dependencies, no external requests at runtime (fonts are self-hosted).

---

## Run it locally

Just open `index.html` in a browser, or serve the folder:

```bash
npx http-server -p 8080
# then open http://localhost:8080
```

A local server is recommended (fonts and images load with the right headers).

---

## Adding your photos

Placeholders are in `assets/img/`. Drop your own images in and update the `src`
in `index.html` — that's the only change needed.

| Where | Placeholder file | Replace with | Suggested size |
|---|---|---|---|
| Hero portrait (arch shape) | `assets/img/portrait.svg` | `portrait.jpg` | 1040 × 1280 px, portrait, face near the top |
| "What I Do" circle photo | `assets/img/avatar.svg` | `avatar.jpg` | 840 × 960 px, portrait |
| Project card images (×6) | `assets/img/project-*.svg` | `project-*.jpg` | 800 × 600 px (4:3) |
| Social preview card | `assets/img/og-cover.svg` | `og-cover.jpg` | 1200 × 630 px |

Then in `index.html` change, for example:

```html
<img src="assets/img/portrait.svg" alt="Portrait of Ankita Kolekar" ... />
<!-- becomes -->
<img src="assets/img/portrait.jpg" alt="Portrait of Ankita Kolekar" ... />
```

The hero photo is cropped to an arch with `object-position: center top`, so a
head-and-shoulders shot with a little headroom works best. A cut-out (transparent
background) PNG looks closest to the reference design.

The six project images are in the order they appear on the page:
`project-sentinelcan`, `project-vision`, `project-cruise`, `project-solar`,
`project-ipc`, `project-traffic`.

---

## Things to fill in

- **Social links** — the LinkedIn and GitHub links in the footer are `href="#"`.
  Search for `TODO` in `index.html` and paste your profile URLs.
- **Résumé** — `assets/docs/Ankita-Kolekar-CV.pdf` is linked from the nav and the
  footer. Replace the file (keep the name) whenever you update your CV.

---

## Structure

```
index.html                  all page content
assets/css/style.css        design system + every component
assets/css/fonts.css        @font-face for the self-hosted fonts
assets/fonts/               Fraunces, Plus Jakarta Sans, Caveat (woff2, latin)
assets/js/main.js           nav, scroll reveals, filters, card expand, counters
assets/img/                 portrait, avatar, project artwork, favicon, OG image
assets/docs/                résumé PDF
```

### Sections

Hero · Selected Works (filterable, click a card to expand) · What I Do ·
The Journey (experience, education, certifications) · Toolbox · Recognition &amp;
stats · Contact footer.

### Design tokens

All colours, radii, shadows and fonts live in `:root` at the top of
`assets/css/style.css`. Change the palette there and the whole site follows.

```css
--ink:    #0B3B3C;   /* deep teal   */
--cream:  #FDF3E9;   /* background  */
--peach:  #F4A386;   /* accent      */
--butter: #F6CE7B;   /* highlight   */
```

---

## Notes

- Responsive from 320 px up; layout switches at 1024 px, 860 px and 620 px.
- Respects `prefers-reduced-motion` — all animation is disabled for users who ask for it.
- Keyboard accessible: skip link, visible focus rings, project cards open with Enter/Space.
- Prints cleanly (decorative shapes and nav are hidden).

## Deploying

Any static host works. For **GitHub Pages**: repository *Settings → Pages →
Deploy from a branch*, pick the branch and the `/ (root)` folder.
