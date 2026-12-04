# MEDGEMMA 2 × MEDEXEC + ARBEXEC — BENEFIT MAP

**To:** Mohammed M. Morgan, M.D., Founder & CEO, IEC, Inc.
**From:** Muse
**Date:** December 4, 2026
**Subject:** Where MedGemma 2 helps MEDEXEC and ARBEXEC — candidate uses, gates, and order of work

## THE SHARED BRAIN

MedGemma 2 (Google, built on Gemma 4, released December 3, 2026) is one clinical model with two sizes: **E4B** (~8B, runs offline on clinic hardware, $0) and **26B MoE** (server tier, 80 GB+ GPU — cost gate, deferred). HAI-DEF terms accepted December 4, 2026 under IEC's Hugging Face account (DrMedo73). Google's published strengths relevant here: **EHRQA 97.7** (answering questions over records), **MedAgentBench 86.3** (multi-step record tasks with tools), **MedCalc-Bench Verified 72.8** (clinical calculations), native **FHIR/SQL tool calling** with guideline citations. All figures are Google's — IEC measures its own before any live use (standing validation duty under HAI-DEF).

## MEDEXEC — RECORDS → RESOLUTION

| MEDEXEC step | MedGemma 2 role | What stays human |
|---|---|---|
| **Record intake** | E4B reads the incoming record set and answers structured questions over it (diagnoses, procedures, dates, codes) — the EHRQA task. Extracts ICD-10/CPT candidates with citations to the record text. | Staff verify every extracted field against the source record before a case opens. |
| **Case brief** | Drafts a one-page encounter summary from the record: what was done, what was billed, what is missing. | Reviewer edits and approves the brief; nothing auto-files. |
| **Completeness check** | Compares the record against the case checklist (operative note, consent, eligibility, EOB) and lists gaps by name. | Human decides whether to request more records or proceed. |
| **Provider records movement** | FHIR tool calling pulls from connected EHRs (read-only first) instead of manual upload where the provider allows it. | Provider's own system and cloud stay theirs; manual route unchanged where no EHR link exists. |

## ARBEXEC — ARBITRATION EXECUTION

| ARBEXEC step | MedGemma 2 role | What stays human |
|---|---|---|
| **Submission drafting** | Drafts the clinical justification narrative from the verified record — the story of the service, tied to guideline citations the model must quote, not invent. | Counsel/reviewer approves every submission before filing; flat-retainer model unchanged. |
| **Amount analysis** | Computes billed vs. QPA/allowed comparisons and supporting calculations via sandboxed code (MedCalc strength), shown with working. | Human checks the math and owns the number filed. |
| **Filing completeness** | Pre-flight check of the evidence package against the IDR entity's requirements; flags missing elements before submission. | Filer confirms; the model never submits. |
| **Comparable-case support** | Summarizes prior comparable cases (our own closed set) into a short brief for the reviewer. | Reviewer selects what, if anything, is cited. |

## GATES — SAME AS CURAVIA, NO SHORTCUTS

1. **Human signs everything.** The model drafts; a named human approves. No auto-filing, no auto-submission, ever.
2. **Validation before live use.** Synthetic/de-identified cases first; our own accuracy measured per product; Google's scores are not evidence for our setting.
3. **PHI stays in-house.** E4B runs locally; any 26B use is either on IEC hardware or Google Cloud under a signed HIPAA BAA — a cost decision for DrMorgan, flagged before incurred.
4. **Regulatory line.** Outputs support documentation and dispute preparation; they do not diagnose or treat. Any diagnostic claim gets separate review (Eleanor) before it ships.
5. **Order of work.** CURAVIA Scribe pilot first (approved December 4, Phase 0 running). MEDEXEC record-Q&A is the natural second proof (same E4B, $0). ARBEXEC drafting follows once record extraction is proven. 26B tier held until pilot results justify the GPU cost.

**Cost: $0** for the E4B path in both products (free weights, existing hardware). Any GPU/cloud cost is flagged before it is incurred, per the standing cost gate.

---

*Companion to the MedGemma 2 vetting memo and connection architecture (December 4, 2026). Benchmark figures are Google's own, unverified for IEC's setting until measured.*
