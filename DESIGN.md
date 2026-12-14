# OnDeck Design System (`DESIGN.md`)

**Source:** Google Stitch Project `OnDeck UI Redesign` (`projects/13556794511067893397`)
**Winning Screen:** `Unified Ruled Folio` (`screens/c9d1a2bb80784c4a87b14c972fb2c72f`), paired with `Archival Paper Ledger` Light tokens (`screens/67019436515b4ffd910b7c49bc690ae7`) and `Nocturnal Saddle & Charcoal` Dark system (`assets/0ad9460bb98a422aacf3e94d04af1035`).

---

## 1. Aesthetic Direction — Tactile Editorial Print-Ledger

OnDeck treats daily tasks and bounties as a physical, high-stakes editorial print-ledger rather than a generic SaaS dashboard.

- **Flat, physical surfaces:** Warm unbleached paper / deep matte charcoal canvases paired with crisp ivory / warm saddle folio surfaces.
- **Hairline discipline:** All structural boundaries, row rules, buttons, and progress tracks use ultra-thin `1px` borders (`#E2DDD5` light / `#2E2A26` dark). Zero drop shadows, zero neon glows, zero backdrop blurs on cards.
- **Accent restraint:** `3px` left category border accents only — never loud full-card color washes.
- **No vibecoded defaults:** No multi-column card grids, no default Tailwind blue/gray buttons, no Western clipart or emojis.

---

## 2. Color Tokens

### Light Mode — Archival Paper Ledger
| Token | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Canvas | `--bg-canvas` | `#F7F5F0` | Primary page canvas (unbleached paper) |
| Surface / Card | `--bg-card` | `#FFFDF9` | Folio surfaces, input bars, drawers, modals |
| Recessed Surface | `--bg-recessed` | `#F2EFE9` | Expanded notes drawers, subtle hover wells |
| Border Hairline | `--border-hairline` | `#E2DDD5` | 1px structural rules, dividers, outlines |
| Primary Ink | `--text-primary` | `#1F1D1A` | Headings, task titles, solid primary CTA fill |
| Secondary Ink | `--text-secondary` | `#70685E` | Monospace metadata, captions, inactive tabs |
| Saddle Brass | `--accent-brass` | `#8B5E3C` | `$` bounty amounts, progress rule, active nav rule |
| Archival Crimson | `--accent-crimson` | `#9E2A2B` | `[CLAIMED]` stamp borders/text, destructive actions |

### Dark Mode — Nocturnal Saddle & Charcoal
| Token | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Canvas | `--bg-canvas` | `#151413` | Primary page canvas (matte charcoal) |
| Surface / Card | `--bg-card` | `#1E1C1A` | Folio surfaces, input bars, drawers, modals |
| Recessed Surface | `--bg-recessed` | `#181615` | Expanded notes drawers, subtle hover wells |
| Border Hairline | `--border-hairline` | `#2E2A26` | 1px structural rules, dividers, outlines |
| Primary Ink | `--text-primary` | `#EDE8E1` | Headings, task titles, solid primary CTA fill |
| Secondary Ink | `--text-secondary` | `#8C8479` | Monospace metadata, captions, inactive tabs |
| Burnished Brass | `--accent-brass` | `#D4A373` | `$` bounty amounts, progress rule, active nav rule |
| Muted Crimson | `--accent-crimson` | `#C94A4B` | `[CLAIMED]` stamp borders/text, destructive actions |

### 3px Left Accent Palette (Task Categories)
| Key | Name | Light Hex | Dark Hex |
| :--- | :--- | :--- | :--- |
| `default` | None | `transparent` | `transparent` |
| `red` | Crimson | `#9E2A2B` | `#C94A4B` |
| `orange` | Rust | `#B85D3B` | `#D47A55` |
| `amber` | Saddle | `#8B5E3C` | `#D4A373` |
| `emerald` | Sage | `#4A6B53` | `#6B9075` |
| `blue` | Slate | `#4A6278` | `#6C8CA8` |
| `purple` | Plum | `#6E536E` | `#967596` |

---

## 3. Typography & Scale

Loaded via `next/font/google`:

- **Editorial Serif (`Newsreader` — `--font-serif`)**
  - Masthead (`OnDeck`): `24px–28px`, weight `600`, tracking `-0.02em`.
  - Section & Modal Headings: `16px–20px`, weight `500–600`, tracking `-0.01em`.
- **Body Sans (`Inter` — `--font-sans`)**
  - Task titles & prose: `14px–15px` (`text-sm sm:text-[15px]`), weight `400–500`, line-height `1.45`.
- **Tabular Monospace (`JetBrains Mono` — `--font-mono`)**
  - All `$` bounty figures, dates, streaks, decay rates, `[CLAIMED]` stamps, and micro-labels.
  - Always enforce `font-variant-numeric: tabular-nums` (`tabular-nums`) so right-aligned dollar columns align vertically.

---

## 4. Layout, Borders & Ergonomics

- **Measure:** Single centered distraction-free column (`max-w-xl` / `576px`), `px-4`, `space-y-5` / `space-y-6`.
- **Corner Radius:** `4px` (`rounded`) for folio blocks, buttons, inputs, and checkboxes; `2px` (`rounded-sm`) for `[CLAIMED]` stamps and accent swatches.
- **Unified Ruled Ledger Table:** Today's tasks sit inside a single `1px`-bordered folio container (`border border-[#E2DDD5] dark:border-[#2E2A26] divide-y divide-[#E2DDD5] dark:divide-[#2E2A26] rounded`) with flush rows and `3px` left category accents.
- **40px+ Touch Targets:**
  - Header `Sync` and `Theme` buttons: `w-10 h-10` (`40×40px`).
  - Header `BOUNTY` pill: `h-10`.
  - Task creation bar: `min-h-[48px]`, `Add` button `h-12`, notes toggle `w-10 h-12`.
  - `End Day` / `Clear All` buttons: `min-h-[40px]`.
  - Mechanical square checkboxes: `16px × 16px` crisp box centered inside a `w-10 h-10` (`40×40px`) hit target.
  - Row action buttons (notes/expand, edit, delete) and drag handle: `min-w-[36px] min-h-[40px]` / `w-10 h-10` mobile-friendly hit areas.
  - Bottom navigation rail: `h-14` (`56px`) with `max-w-xl` centered container and `2px` top active brass rule.

---

## 5. Extracted CSS Variables (`app/globals.css`)

```css
:root {
  --bg-canvas: #F7F5F0;
  --bg-card: #FFFDF9;
  --bg-recessed: #F2EFE9;
  --text-primary: #1F1D1A;
  --text-secondary: #70685E;
  --border-hairline: #E2DDD5;
  --accent-brass: #8B5E3C;
  --accent-crimson: #9E2A2B;
}

.dark {
  --bg-canvas: #151413;
  --bg-card: #1E1C1A;
  --bg-recessed: #181615;
  --text-primary: #EDE8E1;
  --text-secondary: #8C8479;
  --border-hairline: #2E2A26;
  --accent-brass: #D4A373;
  --accent-crimson: #C94A4B;
}
```
