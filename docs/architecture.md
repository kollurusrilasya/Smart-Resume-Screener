# Architecture

## Overview

Screenly is a three-tier app: a React SPA, a FastAPI backend, and a
SQLite database, with Google Gemini as an external AI service.

```
┌─────────────────┐        multipart/form-data        ┌──────────────────┐
│   React + Vite   │ ─────────────────────────────────▶ │     FastAPI       │
│  (Upload page,   │                                     │                   │
│   Dashboard,      │ ◀───────────── JSON ─────────────── │  routers/         │
│   Candidate       │                                     │   resumes.py      │
│   Detail)         │                                     │   candidates.py   │
└─────────────────┘                                     └─────────┬─────────┘
                                                                     │
                                                    ┌────────────────┼────────────────┐
                                                    ▼                                 ▼
                                          ┌──────────────────┐             ┌──────────────────┐
                                          │  services/         │             │  services/         │
                                          │   parser.py         │             │   gemini_client.py │
                                          │  (PyMuPDF + regex)  │             │  (Google Gemini)   │
                                          └──────────────────┘             └──────────────────┘
                                                    │
                                                    ▼
                                          ┌──────────────────┐
                                          │  services/         │
                                          │   scoring.py        │
                                          │  (weighting logic)  │
                                          └─────────┬─────────┘
                                                    ▼
                                          ┌──────────────────┐
                                          │  SQLite             │
                                          │  (models/candidate) │
                                          └──────────────────┘
```

## Request flow: analyzing a resume

1. The **Upload** page collects one or more resume files (PDF/TXT) and
   a job description, then POSTs them as `multipart/form-data` to
   `POST /api/resumes/analyze`.
2. For each file, `services/parser.py` extracts raw text — PyMuPDF for
   PDFs, a plain UTF-8 decode for TXT — and pulls email/phone with
   regex, since those are unambiguous patterns that don't benefit from
   an LLM's judgement.
3. `services/gemini_client.py` sends the raw text to Gemini
   (`response_mime_type: application/json`) to get a structured
   profile: skills, experience, education, certifications, projects,
   and an estimated years of experience.
4. A second Gemini call compares that profile against the job
   description and returns three sub-scores (skills, experience,
   education), a list of missing skills, a one-line summary, and a
   written justification.
5. `services/scoring.py` combines the three sub-scores into one
   overall score using a **fixed, backend-owned formula**
   (skills × 0.5 + experience × 0.3 + education × 0.2) — this is the
   one number in the whole pipeline that isn't left to the model, so
   it stays auditable.
6. The combined record is saved as a `Candidate` row in SQLite and
   returned to the frontend, which renders it immediately and again
   later from `GET /api/candidates`.

## Why this split

- **Regex for contact info, LLM for everything else** — email and
  phone number formats are well-defined; there's no reason to trust a
  model's guess over a pattern match, and it also means the
  extraction prompt can stay focused on the fields that actually
  benefit from language understanding (skills, experience, projects).
- **Score computed in Python, not by the model** — asking an LLM for
  a single 0–100 "overall match" invites an unexplainable black-box
  number. Asking for three sub-scores plus evidence, then applying a
  known formula, means every score can be explained by pointing at
  the weights.
- **SQLite over a hosted DB** — this is a capstone project running
  locally or on a single small instance; SQLite needs no separate
  server and the whole database is one file, which keeps the setup
  story to "clone, install, run."

## Known limitations

- Gemini's structured-output extraction is only as good as the
  resume's formatting — heavily templated or image-based PDFs (no
  extractable text layer) will parse poorly. There's no OCR fallback.
- Scoring is per-resume-per-job-description; there's no caching, so
  re-screening the same resume against the same JD re-runs both
  Gemini calls.
- No authentication — this is a single-recruiter local tool, not a
  multi-tenant SaaS. Adding auth would be a natural next step for
  team usage.
