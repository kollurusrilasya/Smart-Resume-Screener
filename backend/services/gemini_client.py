import json

import google.generativeai as genai

from core.config import get_settings

settings = get_settings()

_configured = False


class GeminiConfigError(RuntimeError):
    """Raised when GEMINI_API_KEY is missing so the router can return a
    clear 500 instead of a confusing SDK traceback."""


def _get_model():
    global _configured
    if not settings.gemini_api_key:
        raise GeminiConfigError(
            "GEMINI_API_KEY is not set. Add it to backend/.env (see .env.example)."
        )
    if not _configured:
        genai.configure(api_key=settings.gemini_api_key)
        _configured = True
    return genai.GenerativeModel(settings.gemini_model)


def _generate_json(prompt: str) -> dict:
    model = _get_model()
    response = model.generate_content(
        prompt,
        generation_config={
            "response_mime_type": "application/json",
            "temperature": 0.2,
        },
    )
    return json.loads(response.text)


EXTRACTION_PROMPT = """You are a resume parser. Read the resume text below and
return ONLY a JSON object with exactly this shape (no markdown, no commentary):

{{
  "name": string,
  "skills": [string],
  "experience": [
    {{"title": string, "company": string, "duration": string, "description": string}}
  ],
  "education": [
    {{"degree": string, "institution": string, "year": string}}
  ],
  "certifications": [string],
  "projects": [
    {{"name": string, "description": string, "technologies": [string]}}
  ],
  "total_experience_years": number
}}

Rules:
- If a field can't be found, use an empty string, empty list, or 0 — never omit the key.
- "total_experience_years" is your best numeric estimate from the work history.
- Keep list items concise; don't copy entire paragraphs verbatim.

Resume text:
---
{resume_text}
---
"""

SCORING_PROMPT = """You are an experienced technical recruiter. Compare the
candidate profile against the job description and return ONLY a JSON object
with exactly this shape (no markdown, no commentary):

{{
  "skills_score": number,        // 0-100, how well candidate skills cover the JD's required skills
  "experience_score": number,    // 0-100, relevance and seniority of experience vs the JD
  "education_score": number,     // 0-100, how well education/certifications match the JD's requirements
  "missing_skills": [string],    // required skills from the JD the candidate does not show
  "summary": string,             // one or two sentences, recruiter-friendly overview of the candidate
  "justification": string        // a short paragraph explaining the scores, citing specific evidence
}}

Job description:
---
{job_description}
---

Candidate profile (JSON):
---
{candidate_json}
---
"""


def extract_resume_data(raw_text: str) -> dict:
    """Turn raw resume text into the structured fields the app stores."""
    prompt = EXTRACTION_PROMPT.format(resume_text=raw_text[:12000])
    return _generate_json(prompt)


def score_against_job(candidate_profile: dict, job_description: str) -> dict:
    """Score a parsed candidate profile against a job description, with
    a recruiter-style written justification."""
    prompt = SCORING_PROMPT.format(
        job_description=job_description[:6000],
        candidate_json=json.dumps(candidate_profile),
    )
    return _generate_json(prompt)
