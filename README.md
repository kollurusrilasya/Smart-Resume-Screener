# Screenly — Smart Resume Screener

An AI-powered resume screener: upload resumes and a job description,
extract structured candidate data, and get an explainable match score
— built as a final-year CSE capstone project with a professional SaaS
look and feel.

## Tech stack

| Layer          | Technology                |
| --------------- | -------------------------- |
| Frontend        | React + Vite               |
| Styling         | Tailwind CSS + shadcn/ui    |
| Animation       | Framer Motion               |
| Backend         | FastAPI                    |
| Resume parsing  | PyMuPDF                    |
| AI              | Gemini Free API             |
| Database        | SQLite                     |
| Charts          | Recharts                   |

## Project structure

```
smart-resume-screener/
├── frontend/                React + Vite + Tailwind app
│   └── src/
│       ├── components/
│       │   ├── ui/          shadcn-style primitives: button, card, textarea, progress, skeleton
│       │   ├── layout/      navbar, footer, hero, feature cards, stats strip
│       │   ├── upload/      dropzone, file preview, job description input, analysis result card
│       │   ├── dashboard/   candidate card, card skeleton, search/sort/filter toolbar
│       │   └── candidate/   score radar chart, experience timeline, detail-page skeleton
│       ├── hooks/           useResumeFiles (upload state)
│       ├── pages/           Landing, Upload, Dashboard, CandidateDetail
│       └── lib/             cn() class-merge helper, api.js (backend calls)
├── backend/                 FastAPI app
│   ├── core/                settings, SQLAlchemy engine/session (config.py, database.py)
│   ├── routers/              health, resumes (analyze), candidates (list/detail)
│   ├── services/             parser (PyMuPDF), gemini_client, scoring (orchestration + weights)
│   └── models/                candidate.py (SQLAlchemy), schemas.py (Pydantic)
├── database/                 resume_screener.db is created here on first run
├── docs/                      architecture.md, demo-script.md
└── README.md
```

## Installation

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs at `http://localhost:5173`. The dev server proxies `/api/*` to the
backend on port 8000 (see `vite.config.js`).

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# edit .env and set GEMINI_API_KEY — get a free key at https://aistudio.google.com/app/apikey
uvicorn main:app --reload
```

Runs at `http://localhost:8000`. Interactive API docs at
`http://localhost:8000/docs`. `database/resume_screener.db` is created
automatically on first startup — no migration step needed for SQLite.

## Features

**Landing page** — dark, glassmorphism-accented hero inspired by
Linear/Stripe/Vercel, with a signature "resume being scanned into a
match score" visual, a stats strip, and a feature grid.

**Upload** — drag-and-drop for PDF/TXT resumes (file preview, remove
button) plus a job description textarea. Submitting calls the backend
directly and renders a result card per candidate as soon as scoring
finishes.

**AI analysis** — each resume is parsed into skills, experience,
education, certifications, and projects, then scored against the job
description across three dimensions (skills, experience, education),
with missing skills and a written, recruiter-facing justification.

**Dashboard** — every screened candidate, with search (name, email, or
skill), sort (highest match, most experience, name), and an experience
range filter. Loading skeletons while candidates are fetched, empty
states when there's nothing to show yet.

**Candidate detail** — full profile: resume summary, a radar chart of
the skills/experience/education breakdown, an experience timeline,
education, certifications, projects, missing skills, and the AI's
justification for the score.

## API reference

| Method | Path                       | Description                                          |
| ------ | -------------------------- | ----------------------------------------------------- |
| GET    | `/api/health`               | Liveness check                                        |
| POST   | `/api/resumes/analyze`      | Multipart form (`files[]` + `job_description`) → parses, scores, stores, and returns each candidate |
| GET    | `/api/candidates`           | All stored candidates, highest score first             |
| GET    | `/api/candidates/{id}`      | Full profile for one candidate                         |

## How scoring works

Gemini is called twice per resume — once to extract a structured
profile, once to score that profile against the job description
(skills/experience/education sub-scores, missing skills, summary,
justification). The **overall score is computed by the backend**, not
the model, using a fixed formula:

```
overall = skills_score × 0.5 + experience_score × 0.3 + education_score × 0.2
```

Email and phone are extracted with regex rather than left to the LLM,
since those are unambiguous patterns. See
[`docs/architecture.md`](./docs/architecture.md) for the full request
flow and the reasoning behind these choices, and
[`docs/demo-script.md`](./docs/demo-script.md) for a 2–3 minute demo
walkthrough.

## Expected output

- `/` — the landing page with the animated hero, stats strip, and
  feature grid.
- `/upload` — add a resume and a job description (20+ characters),
  click **Analyze resumes**, and a result card appears with the
  overall score, sub-score breakdown, AI summary, and missing skills.
- `/dashboard` — every candidate screened so far, searchable, sortable,
  and filterable by experience.
- `/candidates/:id` — a candidate's full profile with the score radar
  chart, experience timeline, and AI recommendations.
- `GET /api/health` → `{"status": "ok", "service": "smart-resume-screener-api"}`.
- Without a `GEMINI_API_KEY` set, `/api/resumes/analyze` returns a
  clear `500` pointing at `.env` — no silent failure or fake data.

## Known limitations

- No OCR fallback — image-only PDFs (no extractable text layer) won't
  parse well.
- No caching — re-analyzing the same resume against the same job
  description re-runs both Gemini calls.
- No authentication — built as a single-recruiter local tool, not a
  multi-tenant SaaS.

