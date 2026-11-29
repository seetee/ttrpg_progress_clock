# Plan: modules, tests, accessibility

Branch `modules-and-tests`, one commit per step, merged through a PR.
Each step leaves the app working.

## Steps

- [x] **1. Tooling.** `package.json` (`"type": "module"`, private, no
      runtime dependencies) with `@biomejs/biome` pinned to exactly
      `2.6.9` and a `package-lock.json`. `biome.json` matches the existing
      style (2-space indent, single quotes). `node_modules/` git-ignored.
- [x] **2. Split into ES modules, no behaviour change.** `model.js`
      (palettes, presets, sanitize, persistence, clock mutations),
      `view.js` (SVG, rendering, focus), `app.js` (events, dialog, wake
      lock, SW registration), loaded via `type="module"`. Service-worker
      precache list and cache version updated. Folded in: the chip
      listener moves to `initEvents()`, `editingId` resets on the dialog's
      `close` event, `autofocus` replaces the focus `setTimeout`, and the
      stale "chamfered" comment is corrected.
- [x] **3. Tests** in `test/*.test.js` via `npm test` (`node --test`):
      `sanitize()`, `arcPath()`, `escHtml()`, `clockLabel()`, and the
      advance/decrement/edit limits.
- [x] **4. Clock as `<button>`** with an `aria-hidden` SVG inside; the
      native button handles Enter/Space, Backspace stays. One shared
      hidden hint ("Enter or Space to advance, Backspace or long-press to
      step back") linked from every clock with `aria-describedby`.
- [x] **5. Outlined empty segments:** stroke in the palette's base colour
      (3.8–9.2:1 against the card), slightly wider gaps.
- [x] **6. −1 button in edit mode**, delegated through `data-action`.
- [x] **7. Docs:** README (server-only running, tests, lint, features, AA
      claim), `CLAUDE.md` (architecture, tests and dev dependency).

## Deviations

- Step 1 also applied Biome's formatting (its own commit) and fixed its
  first lint findings: dead code, missing button types, icon titles.
- Step 2 moved `--fill`/`--ratio` into one helper, `fillVars()`, which
  removes the "keep the two in step" rule from `CLAUDE.md`.
- The README and `CLAUDE.md` were updated in each step's own commit, so
  step 7 only completed the manual checklist.

## Done when

- `npm test` passes.
- `npx biome check` is clean.
- The manual checklist (tap, long-press, keyboard, screen-reader hint,
  −1 button, outlines) passes on desktop and a phone.

## Left out

- Playwright or any browser automation.
- Any dependency that ships to users; Biome is development-only.
- Opening the app from `file://`: ES modules need a server.
