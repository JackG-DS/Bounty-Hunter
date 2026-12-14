# OnDeck Design System (`DESIGN.md`)

**Source:** Google Stitch Project `OnDeck UI Redesign` (`projects/13556794511067893397`)
**Active Screen:** Variant 1 — **Archival Paper Ledger (Light Editorial, Mobile)** (`screens/67019436515b4ffd910b7c49bc690ae7`, `assets/5921ed232bf343848122ddcbf817b0fa`), with dark-mode support derived from `Nocturnal Saddle & Charcoal` (`assets/0ad9460bb98a422aacf3e94d04af1035`).

---

## 1. Aesthetic Direction — Archival Paper Ledger

OnDeck treats daily tasks and bounties like freshly typeset archival broadsheet slips — warm unbleached paper, crisp ivory cards, ultra-thin `1px` hairlines, and espresso ink typography.

- **Default Light Experience:** Warm unbleached paper (`#F7F5F0`) canvas and crisp ivory (`#FFFDF9`) separated task slips (`space-y-2`, `rounded-md`). Dark mode (`#151413` / `#1E1C1A`) remains available via the header theme toggle.
- **Hairline Discipline:** Every container, button, badge, and divider uses a crisp `1px` hairline (`#E2DDD5` light / `#2E2A26` dark). Zero drop shadows, zero neon glows.
- **Accent Restraint:** `3px` left category color accent bars (`absolute left-0 top-0 bottom-0 w-[3px]`) and warm parchment completed slips (`bg-[#F2EFE9]/75 dark:bg-[#181615]`).
- **No Vibecoded Defaults:** No SaaS card grids, no default Tailwind gray/blue buttons, no Western clipart or emojis.

---

## 2. Color Tokens

### Light Mode — Archival Paper Ledger (Default)
| Token | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Canvas | `--bg-canvas` | `#F7F5F0` | Primary page canvas & sticky masthead |
| Surface / Slip | `--bg-card` | `#FFFDF9` | Active task slips, input bar, drawers, bottom nav |
| Recessed / Completed | `--bg-recessed` | `#F2EFE9` | Completed slips (`75%`), expanded notes drawer, `+TODAY` badge |
| Border Hairline | `--border-hairline` | `#E2DDD5` | `1px` structural rules, dividers, outlines |
| Primary Ink | `--text-primary` | `#1F1D1A` | Headings, task titles, solid primary CTA & active tab blocks |
| Secondary Ink | `--text-secondary` | `#70685E` | Monospace metadata, captions, inactive nav tabs |
| Saddle Brass | `--accent-brass` | `#8B5E3C` | `$` bounty amounts, weekly total, `3px` progress fill |
| Archival Crimson | `--accent-crimson` | `#9E2A2B` | `[CLAIMED]` bordered stamps, `Clear All`, destructive actions |

### Dark Mode — Nocturnal Saddle & Charcoal (Optional via Theme Toggle)
| Token | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Canvas | `--bg-canvas` | `#151413` | Primary page canvas & sticky masthead |
| Surface / Slip | `--bg-card` | `#1E1C1A` | Active task slips, input bar, drawers, bottom nav |
| Recessed / Completed | `--bg-recessed` | `#181615` | Completed slips, expanded notes drawer |
| Border Hairline | `--border-hairline` | `#2E2A26` | `1px` structural rules, dividers, outlines |
| Primary Ink | `--text-primary` | `#EDE8E1` | Headings, task titles, solid primary CTA & active tab blocks |
| Secondary Ink | `--text-secondary` | `#8C8479` | Monospace metadata, captions, inactive nav tabs |
| Burnished Brass | `--accent-brass` | `#D4A373` | `$` bounty amounts, weekly total, `3px` progress fill |
| Muted Crimson | `--accent-crimson` | `#C94A4B` | `[CLAIMED]` bordered stamps, `Clear All`, destructive actions |

### 3px Left Accent Palette (Task Categories)
| Key | Name | Light Hex | Dark Hex |
| :--- | :--- | :--- | :--- |
| `default` | None | `#E2DDD5` | `#2E2A26` |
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
  - Masthead (`OnDeck`): `26px`, weight `700`, tracking `-0.02em`.
  - Section Headings (`TODAY'S TASKS (N)`, `Tomorrow`, Weekly `$` total): `18px–30px`, weight `500–600`.
- **Body Sans (`Inter` — `--font-sans`)**
  - Task titles & prose: `14px–15px`, weight `500`, line-height `1.4`.
- **Tabular Monospace (`JetBrains Mono` — `--font-mono`)**
  - `$` bounty figures, dates, streaks, decay rates, `[CLAIMED]` stamps, and micro-labels (`tabular-nums`).

---

## 4. Layout, Components & Ergonomics

- **Measure:** Single centered distraction-free column (`max-w-xl` / `576px`), `px-4`, `space-y-5`.
- **Corner Radius:** `6px` (`rounded-md`) for task slips, segmented pill container, input bar, buttons, and active bottom nav tab; `4px` (`rounded`) for mechanical checkboxes and `[CLAIMED]` stamps; `rounded-full` for category accent swatches.
- **Task Slips:** Separated `space-y-2` archival slips (`rounded-md border`) with `3px` left accent bars, `40×40px` checkbox hit targets (`18×18px` visual square box filled with solid espresso ink `#1F1D1A` when checked), and warm parchment `#F2EFE9]/75` completed state.
- **40px+ Touch Targets:** `40×40px` header Sync & Theme buttons, `40px` height `BOUNTY` pill / `End Day` / `Clear All`, `48px` height task input bar & `Add` CTA, `40×40px` mechanical checkboxes, `48px+` bottom nav tab blocks.
