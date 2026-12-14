# OnDeck Design System (`DESIGN.md`)

**Source:** Google Stitch Project `OnDeck UI Redesign` (`projects/13556794511067893397`) — Variant 1 **Archival Paper** (`screens/67019436515b4ffd910b7c49bc690ae7`), adapted for **OnDeck** (daily tasks, Tomorrow staging, On Deck queue, recurring templates, and history — with all bounty/ledger mechanics removed).

---

## 1. Aesthetic Direction — Archival Paper Editorial

- **Default Light Experience:** Warm unbleached paper (`#F7F5F0`) canvas and crisp ivory (`#FFFDF9`) separated task slips (`space-y-2`, `rounded-md`). Dark mode (`#151413` / `#1E1C1A`) remains available via the header theme toggle.
- **Hairline Discipline:** Every container, button, badge, and divider uses a crisp `1px` hairline (`#E2DDD5` light / `#2E2A26` dark). Zero drop shadows, zero neon glows.
- **Custom Identity:** Uses the custom OnDeck stacked-cards icon (`/icons/icon-192.png`, `/icons/icon-512.png`, `/favicon.ico`, `/apple-touch-icon.png`) in the masthead and PWA manifest.
- **Accent Restraint:** `3px` left category color accent bars (`absolute left-0 top-0 bottom-0 w-[3px]`) and warm parchment completed slips (`bg-[#F2EFE9]/75 dark:bg-[#181615]`).

---

## 2. Color Tokens

### Light Mode — Archival Paper (Default)
| Token | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Canvas | `--bg-canvas` | `#F7F5F0` | Primary page canvas & sticky masthead |
| Surface / Slip | `--bg-card` | `#FFFDF9` | Active task slips, input bar, drawers, bottom nav |
| Recessed / Completed | `--bg-recessed` | `#F2EFE9` | Completed slips (`75%`), expanded notes drawer |
| Border Hairline | `--border-hairline` | `#E2DDD5` | `1px` structural rules, dividers, outlines |
| Primary Ink | `--text-primary` | `#1F1D1A` | Headings, task titles, solid primary CTA & active tab blocks |
| Secondary Ink | `--text-secondary` | `#70685E` | Monospace metadata, captions, inactive nav tabs |
| Saddle Brass | `--accent-brass` | `#8B5E3C` | Streak icon, `3px` progress fill, accent highlights |
| Archival Crimson | `--accent-crimson` | `#9E2A2B` | `Clear All` and destructive actions |

### Dark Mode — Nocturnal Saddle & Charcoal (Optional via Theme Toggle)
| Token | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Canvas | `--bg-canvas` | `#151413` | Primary page canvas & sticky masthead |
| Surface / Slip | `--bg-card` | `#1E1C1A` | Active task slips, input bar, drawers, bottom nav |
| Recessed / Completed | `--bg-recessed` | `#181615` | Completed slips, expanded notes drawer |
| Border Hairline | `--border-hairline` | `#2E2A26` | `1px` structural rules, dividers, outlines |
| Primary Ink | `--text-primary` | `#EDE8E1` | Headings, task titles, solid primary CTA & active tab blocks |
| Secondary Ink | `--text-secondary` | `#8C8479` | Monospace metadata, captions, inactive nav tabs |
| Burnished Brass | `--accent-brass` | `#D4A373` | Streak icon, `3px` progress fill, accent highlights |
| Muted Crimson | `--accent-crimson` | `#C94A4B` | `Clear All` and destructive actions |

---

## 3. Typography & Layout

- **Editorial Serif (`Newsreader` — `--font-serif`):** Masthead (`OnDeck`), section headings (`TODAY'S TASKS (N)`, `Tomorrow`), KPI numerals.
- **Body Sans (`Inter` — `--font-sans`):** Task titles and prose (`14px–15px`).
- **Tabular Monospace (`JetBrains Mono` — `--font-mono`):** Dates, streaks, progress percentages, and action labels (`tabular-nums`).
- **40px+ Touch Targets:** `40×40px` Sync & Theme buttons, `40px` height streak pill / `End Day` / `Clear All`, `48px` height task input bar & `Add` CTA, `40×40px` mechanical checkboxes, `48px+` bottom nav tab blocks.
