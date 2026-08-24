# Demo script (2–3 minutes)

A suggested walkthrough for a placement interview or project
submission demo.

## 1. Open on the landing page (20s)

> "This is Screenly — a resume screener that parses resumes, compares
> them against a job description, and gives every candidate an
> explainable match score instead of a black-box number."

Point out the hero's live "scanning" visual — it's showing exactly
what the tool does: parse, then score across three dimensions.

## 2. Upload a resume + job description (45s)

Go to **Screen a resume**. Drag in one or two sample resumes (PDF),
paste a real job description (a few paragraphs works best — more
context means a better score).

> "The parser pulls out skills, experience, education, certifications
> and projects using PyMuPDF and Gemini. Email and phone are pulled
> with regex rather than left to the model, since those are
> unambiguous patterns."

Click **Analyze resumes**. While it's loading:

> "Under the hood, this makes two calls to Gemini — one to extract a
> structured profile, one to score that profile against the JD — and
> the overall score is a formula the backend computes itself: skills
> 50%, experience 30%, education 20%. That's the 'explainable' part —
> it's not the model inventing a number."

## 3. Show the result card (20s)

Point at the sub-scores and the missing-skills chips.

> "Recruiters get the score, the breakdown, and a plain-language
> summary — not just a pass/fail."

## 4. Switch to the Dashboard (45s)

> "Every screened candidate is stored, so recruiters aren't
> re-uploading resumes each session."

Demonstrate:
- Typing into search (by name/email/skill)
- Changing the sort dropdown (highest match, most experience)
- Changing the experience filter

## 5. Open a candidate detail page (30s)

Click into a candidate card.

> "This is the full profile: the radar chart is the same three-score
> breakdown, now with the experience timeline, education, and
> projects extracted from the resume — plus the AI's written
> justification and any missing skills, so a recruiter can see
> exactly why a score landed where it did."

## Closing line

> "The stack is React, FastAPI, SQLite, and Gemini — intentionally
> lightweight so it's easy to run locally, but the scoring pipeline
> and data model are the same shape you'd use for a production
> version."
