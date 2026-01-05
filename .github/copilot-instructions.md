## Quick orientation

- Project type: Single-page static website (HTML/CSS/vanilla JS). No build tools, package.json, or tests present.
- Key files:
  - `index.html` — main markup and sections (hero, about, events, gallery, schedule, register).
  - `script.js` — all interactive behavior (DOM listeners, timers, filters, lightbox, confetti).
  - `style.css` — visual theme (neon gradients), responsive rules, animations.
  - `images/` — static assets (videos, icons, gallery images).

## High-level architecture and intent

- This is a purely client-side site. JavaScript manipulates DOM elements directly via IDs/classes; there is no server-side logic. The goal is a festival landing page with interactive UI: a hero video, event cards (flip), gallery slider/lightbox, countdown, registration form with confetti.

## Important patterns and conventions to follow

- Vanilla DOM API only: prefer querySelector/getElementById and event listeners over frameworks.
- CSS uses a neon gradient theme and a handful of section-level classes (e.g. `.event-card`, `.card-inner`, `.gallery-slider`). Keep class names consistent when editing both JS and HTML.
- Minimal progressive enhancement: features assume modern browsers (use of `Element.animate`, `requestAnimationFrame`, `scrollIntoView` with smooth behavior).

## Known, discoverable issues you can safely address

These are real mismatches found while scanning files — fix them when making behavioral changes.

- Gallery image selector mismatch: `script.js` adds click handlers to `.gallery-img`, but `index.html`'s gallery images in `.slides` currently have no `class="gallery-img"`. Either add `class="gallery-img"` to gallery `<img>` elements in `index.html` or change the selector in `script.js`.
- Countdown DOM elements missing: `script.js` expects elements with IDs `days`, `hours`, `minutes`, `seconds` but `index.html` does not include a `#countdown` block. Add the markup or guard `document.getElementById(...)` calls to avoid runtime null errors.
- Hero selector inconsistencies: CSS and JS use different selectors/casing (`#heroVideo` vs `#hero-video`, `.hero` vs `#hero`). Standardize on `id="hero"` (already used on the section) and `id="hero-video"` for the video element, then update CSS/JS to match.

When you change a selector, update all three places (HTML, CSS, JS) and test in the browser console for `null` references.

## Typical tasks an agent may be asked to do (and how to approach them)

- Add a new gallery image: put the file in `images/`, add an `<img class="gallery-img" src="images/NAME.png" alt="...">` inside the gallery `slides` container, and verify lightbox opens.
- Fix the countdown: either add the `#countdown` markup in `index.html` or wrap the JS so it checks `if (document.getElementById('days')) { ... }` to avoid errors when countdown markup is absent.
- Improve accessibility: ensure all `<img>` have non-empty `alt` attributes and interactive elements are keyboard-focusable (e.g., add `tabindex="0"` to card fronts if needed).

## Debugging and developer workflows

- No build step: preview by opening `index.html` in a browser or run a simple static server. From PowerShell (recommended):

```powershell
# from repository root
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

- Use browser DevTools Console to catch runtime errors (look for `TypeError: Cannot set property 'innerText' of null` — indicates missing DOM elements or selector mismatches).
- When editing JS, use `console.log(...)` and breakpoints; prefer small, local changes (fix selectors first) rather than sweeping structural refactors.

## Good-first PR suggestions (examples)

- Add missing `class="gallery-img"` to the 10 gallery `<img>` entries in `index.html` so the lightbox works out-of-the-box.
- Add a guarded countdown markup or JS guard to prevent console errors on page load.
- Consolidate hero selector naming: ensure `#hero-video` is referenced consistently in CSS and JS (remove `#heroVideo` camelCase variant).

## Where to look for examples in the repo

- Use `script.js` to see how event filters, lightbox, confetti, and animations are implemented (good examples of vanilla DOM event wiring).
- Use `style.css` to follow the naming and visual patterns (gradient tokens, `.event-card` flip animation, `.gallery-slider`).
- Edit `index.html` for structural changes; keep ID/class names aligned with `script.js`.

## Safety and behavioral constraints

- Do not introduce new build tools or runtime dependencies without explicit approval. This repo is intentionally dependency-free.
- Keep changes small and reversible: prefer changing HTML/CSS/JS in separate, focused commits.

---

If any of the sections above are unclear or you'd like me to expand examples (e.g., exact patch to fix the gallery selector and countdown), tell me which fix to apply and I'll create the PR-ready edits.
