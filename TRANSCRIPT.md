# AnggaranKu — build transcripts

The AI coding-agent sessions that built this entry, as the competition
asks for. No secrets, keys, or credentials appear here.

## Session 1 — initial build (commit 3d5427c)

- **When:** 29 November 2026, early morning WIB.
- **Session:** `2e45af66-91a0-463e-b4b9-cc0335eef280`.
- **What was built:** "AnggaranKu", a household budget site for the
  Santoso Family (Aldi, Sari, and 2 children, South Jakarta), November
  2026, in Bahasa Indonesia. Six hash-routed pages — Dashboard,
  Transactions, Budget, Categories, Savings, Reports — with real,
  mutually consistent figures: income Rp 11,500,000, spending
  Rp 7,322,000 across 29 transactions, savings Rp 4,178,000 (36.3%).
  Source split into files with one clear job each: `app/data.js`
  (family data and derived totals), `app/format.js` (Rupiah, dates,
  percents), `app/main.js` (router and interactions), `app/views.js`
  (page views), plus `app/index.html` and `app/style.css`. An
  add-transaction form updated the totals everywhere. Four screenshots
  were taken with a headless browser (Camoufox/Firefox). The entry was
  committed as `3d5427c` and sent to the owner for review.

## Session 2 — owner revision round (this commit)

- **When:** 29 November 2026, daytime WIB.
- **Session:** `25837fc8-e278-4cca-85a8-23b29ee2b7c6`.
- **What changed:**
  1. The whole site was translated from Indonesian to English. The
     household identity and the Rupiah amounts stayed Indonesian
     (Santoso Family, South Jakarta, Rp) — only the interface text
     changed.
  2. This `TRANSCRIPT.md` was added at the repo root, written in this
     session.
  3. All site data (transactions, income, bills, savings goals) is now
     persisted in `localStorage` and seeded from the defaults only on
     first run. A transaction added through the form survives a reload
     (verified in the browser).
  4. A Bills section was added: its own page plus a "Bills due"
     figure on the Dashboard (Rp 900,000 still unpaid in November,
     Rp 350,000 of it overdue). Ten real bills with due dates and
     paid / due / overdue status; marking one paid updates the
     Dashboard at once.
  5. A working cost calculator was added (family trip / meal out /
     home repair): people, nights, and cost per person per night give
     a live total, per person, per night, and per person per night.
  6. Transactions can now be added, edited, and deleted. Every row
     has a person column (Aldi / Sari / Kids), and the filters gained
     a person filter and a date-range filter alongside the category
     filter and search.
  7. A dark-mode toggle was added to the header; the choice is saved
     in `localStorage` and survives a reload (verified). One of the
     four screenshots shows dark mode.
  8. Navigation and buttons now use inline SVG icons instead of
     emoji, with short text labels beside them.
  9. Monthly plans per family member were added on the Budget page
     (Aldi Rp 2,100,000 planned, Sari Rp 2,900,000, Kids
     Rp 2,600,000), with actual spending taken from each member's
     transactions.
  10. **Not done, on purpose:** consolidating the JavaScript into a
      single file was dropped. The brief's fifth judging criterion
      explicitly rewards source "split into files with one clear job
      each, named for what they do", so the four-file split
      (`data.js`, `format.js`, `main.js`, `views.js`) was kept.
  11. Two narrative bugs were fixed and every derived number was
      recomputed from the base figures: November (Rp 7,322,000) is now
      correctly named the cheapest month in the report, not August;
      and the emergency-fund target is now 3 months of expenses
      (Rp 21,966,000), with Rp 9,750,000 saved = 44% = about 1.3
      months of cover, stated the same way on every page.
  12. All four screenshots were retaken as full-page captures so
      nothing important is cut off, then resized to fit the
      competition's 1280 px long-side limit.
- **Verification in this session:** every page opened at desktop and
  phone width; every control clicked (add / edit / delete, all
  filters, calculator inputs, dark-mode toggle, bill status changes);
  add-transaction, bill, and dark-mode persistence confirmed across
  reloads; all figures recomputed with Node; `main.ts` run twice with
  byte-identical output.
- **Not submitted yet:** this revision was committed only. The owner
  reviews the entry on GitHub first; submission happens only on his
  word.
