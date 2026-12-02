# LIB-07 — Free Children's E-Book Publishers & Editions Review (2026-12-01)

Audited all priority illustrated children's book publishers against SharpStudy's E-Library policy (₹0 cost, explicit redistributable CC0 / CC BY / CC BY-SA licence, direct PDF without login/paywall, complete creator credits, readable layout).

| Priority | Publisher | Live Check (2026-12-01) | Licence Verified | Direct PDF Route | Decision |
|---:|---|---|---|---|---|
| 1 | **Book Dash** (`bookdash.org`) | HTTP 200 | Yes (`CC BY 4.0`) | `/book-source-files/?view-file=...` returns HTML viewer (not direct raw PDF) | Keep `planned`; collect via Global Digital Library API mirror or dedicated adapter |
| 2 | **StoryWeaver (Pratham Books)** (`storyweaver.org.in`) | HTTP 200 | Yes (`CC BY 4.0`, best for EN/TA/HI) | Web UI PDF downloads require browser/session | Keep `planned`; collect via Global Digital Library API mirror (`CC-BY-4.0`) |
| 3 | **Global Digital Library** (`content.digitallibrary.io/api/`) | HTTP 200 | Yes (`CC-BY-4.0` per book) | Public JSON API aggregating Book Dash + StoryWeaver + African Storybook | **Recommended next adapter** (cleanest multi-language EN/TA/HI CC-BY-4.0 feed) |
| 4 | **FreeKidsBooks.org** (`freekidsbooks.org`) | HTTP 200 | **No explicit CC tag on sampled page** (`The Fool and the Wise`) | Direct PDF exists, but lacks explicit redistributable CC licence on page | Hold back (`needs-check`); only ever admit individual titles with explicit CC BY / CC0 notice |
| 5 | **Storybooks Canada** (`storybookscanada.globalstorybooks.net`) | HTTP 200 | Yes (`CC BY 3.0 / 4.0`) | Direct public PDFs, hash-pinned | **`ready` & active** (12 screened, SHA-256-pinned editions live in `reviewed-books.json`) |

## Outcome
- All 4 candidate publishers inspected live with documented licence, PDF route, and redistribution verdicts.
- `tools/library/sites.json` updated with `2026-12-01` verification notes.
- Strict copyright safety preserved: zero unverified or ambiguous-licence PDFs admitted.
