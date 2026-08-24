from datetime import datetime

from pydantic import BaseModel


class CandidateOut(BaseModel):
    """API representation of a screened candidate. Mirrors the
    Candidate DB model but decoupled from it, so the DB schema can
    change without breaking the frontend contract."""

    id: int
    name: str
    email: str
    phone: str
    resume_filename: str

    skills: list[str]
    experience: list[dict]
    education: list[dict]
    certifications: list[str]
    projects: list[dict]
    total_experience_years: float

    overall_score: float
    skills_score: float
    experience_score: float
    education_score: float
    missing_skills: list[str]
    summary: str
    justification: str

    created_at: datetime

    model_config = {"from_attributes": True}


class CandidateSummaryOut(BaseModel):
    """Slimmer shape for list views (dashboard cards) where the full
    resume payload isn't needed."""

    id: int
    name: str
    email: str
    overall_score: float
    skills: list[str]
    total_experience_years: float
    summary: str
    created_at: datetime

    model_config = {"from_attributes": True}
