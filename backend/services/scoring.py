from services import gemini_client, parser

# Weighted, on the backend rather than left to the LLM, so the overall
# score is a transparent formula recruiters can be told about — not a
# number the model invented on its own.
SKILLS_WEIGHT = 0.5
EXPERIENCE_WEIGHT = 0.3
EDUCATION_WEIGHT = 0.2


def build_candidate_record(file_bytes: bytes, filename: str, job_description: str) -> dict:
    """Full pipeline for one resume: extract text -> structured profile
    -> score against the job description -> one dict ready to persist."""

    raw_text = parser.extract_text(file_bytes, filename)
    contact = parser.extract_contact_details(raw_text)

    profile = gemini_client.extract_resume_data(raw_text)
    # Regex contact details win over the LLM's guess — they're either
    # right or absent, never approximately right.
    if contact["email"]:
        profile["email"] = contact["email"]
    if contact["phone"]:
        profile["phone"] = contact["phone"]

    score = gemini_client.score_against_job(profile, job_description)

    overall_score = round(
        score["skills_score"] * SKILLS_WEIGHT
        + score["experience_score"] * EXPERIENCE_WEIGHT
        + score["education_score"] * EDUCATION_WEIGHT,
        1,
    )

    return {
        "name": profile.get("name", ""),
        "email": profile.get("email", ""),
        "phone": profile.get("phone", ""),
        "resume_filename": filename,
        "skills": profile.get("skills", []),
        "experience": profile.get("experience", []),
        "education": profile.get("education", []),
        "certifications": profile.get("certifications", []),
        "projects": profile.get("projects", []),
        "total_experience_years": profile.get("total_experience_years", 0),
        "job_description": job_description,
        "overall_score": overall_score,
        "skills_score": score["skills_score"],
        "experience_score": score["experience_score"],
        "education_score": score["education_score"],
        "missing_skills": score.get("missing_skills", []),
        "summary": score.get("summary", ""),
        "justification": score.get("justification", ""),
    }
