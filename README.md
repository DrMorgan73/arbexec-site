# ARBEXEC — public website

Public marketing site for ARBEXEC, IEC's No Surprises Act / federal IDR
case-preparation system. Same design system as the MEDEXEC public site
(navy/teal/cyan palette, type stacks, hero + case panel, cards,
universal-NDA panel, footer), ARBEXEC content throughout.

**Rebuilt December 13, 2026 to the CURA6 website standard**
(DrMorgan: "go ahead all", all public websites): short equal pages
per section, no long pages, no repetition — a fact lives on one
page and the others link to it — every button/link wired (no dead
`href="#"`), desktop + mobile, EN/ES parity, guard tests
(`node --test tests/site-guard.test.mjs`).

This site is **not** the ARBEXEC application. The application
(`parity-idr`) stays behind its per-user portal gate on its own
deployment (app.arbexec.com); the only link into it is Sign In.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: hero + illustrative (synthetic, labeled) case panel, the problem, link cards to every section. Carries the line: "IEC prepares and qualifies. IEC does not file." |
| `workflow.html` | The six stages: intake (FHIR R4/SMART or manual upload), cited eligibility, open negotiation, packet, certified-filer handoff, outcome |
| `capture.html` | The capture layer: cohort sweep, underpayment, downcode/bundling, CARC/RARC classification, deadline radar, honest routing |
| `engines.html` | The 29 named engines — the bulletproof five added Dec 12, 2026 (QPA verification, offer optimization, payer-behavior scoring, duplicate detection, denial-pattern mining) plus the original 24; honest limits |
| `why.html` | Why this works: no cherry-picking, cited not guessed, deadlines, data boundary, human-verified figures |
| `pilot.html` | Pilot status, unadorned: zero filed cases to date, synthetic data only, January 15, 2027 IDR Gateway readiness; the IEC team |
| `rules.html` | The rulebook: the federal IDR rules behind every verdict, plain language, each cited to 45 CFR 149.510 |
| `for-providers.html` | For hospitals & practices: who it serves (intake/capture/data facts live on their pages and are linked) |
| `demo.html` | One universal IEC CNDA (`?origin=arbexec`) opens the guided walkthrough; no public demo, no demo login |
| `contact.html` | Talk to IEC: email, phone, IEC contact page |
| `styles.css` / `site.js` | Shared design system + EN/ES language switch (English in the HTML; Spanish in dictionaries, fallback to English per string) |

## House rules carried in this build

- No fees, no pricing, no percentage-of-recovery language anywhere.
  Pricing visibility is unchanged (none) — any change is flagged to
  DrMorgan first, never added silently.
- No filer names, no partner/channel names, no hospital or client names,
  no recovery statistics.
- No photo credits (the site ships no stock photography).
- Demo interest routes only through the central IEC CNDA
  (`https://iecincglobal.com/cnda.html?origin=arbexec`). There is no
  public demo and no demo login for ARBEXEC.
- Honest capability copy: intake is the two real routes — FHIR R4 /
  SMART connection (enabled per organization during onboarding,
  through the EHR vendor's registration) and manual upload. Zero
  filed cases, synthetic-only phase, and the January 15, 2027
  Gateway date are stated on `pilot.html` only. No claim of a live
  vendor integration, certification, win rate, or filed volume.
- The nav and footer carry a **Sign In** button to the application
  portal (`https://app.arbexec.com/portal/signin`), where the
  credentials standard applies: password eye + forgot password +
  passkey (Face/fingerprint) MFA.

## Resolved / status

1. **CNDA origin tag:** resolved — the site links the central CNDA
   directly with `?origin=arbexec` (commit f546565, per the Nov 22,
   2026 all-assets ruling).
2. **Logo:** `assets/logo.webp` is the MEDEXEC-matched "scales" concept
   from the Nov 22, 2026 concept round. DrMorgan's final pick between
   the concepts is still pending; the asset swaps in one file when he
   picks.
3. **Hosting:** this site serves at the arbexec.com apex; the gated
   application lives at app.arbexec.com on its own deployment.
   Both are Medical Team (Vercel `inssnapp`) projects fed by
   DrMorgan73 GitHub repos; push to `main` deploys production.
