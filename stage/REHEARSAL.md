# Hero stage rehearsal

**Gold copied:** `phone-touch` (phone inset in a coloured stage, running off the bottom, touch cursor).

**What changed from the gold:** the screen is SmallWorks' own Make flow, rebuilt from the iOS source. Make sheet at the medium detent, the "What should it show?" card and idea chips, the glass composer with the keyboard up. Then building (the sentence bubble, a stipple card revealing the widget, the three-step checklist), then "Lisbon is ready." with Add to Home Screen. The sheet drops and the widget falls into the Widgets grid. The loop is a conveyor of three sentences (Lisbon, payday, Mum). The grid keeps the two newest; swaps happen under the full sheet, so nothing rewinds in view.

**Poster:** the done state, with the widget and "is ready." on screen.

**Compact:** 358 × 556 below 500px, phone 310 wide, inset 24.

**Checked:** every named frame (open, typed, build, done, home, later) at 520 and 358 wide. Live frames sampled across the loop at 1440 in the browser; the page at 390 and 1440.

**Not checked:** `film.mjs --gate` and the contact sheet. Headless Chrome won't launch on this machine, so frames were captured through the Cursor browser instead. Press timing was not stepped frame by frame.

Build: `npm run build` writes `../assets/hero/hero.js` and `hero.css`.
