from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import desc
from sqlalchemy.orm import Session

from core.database import get_db
from models.candidate import Candidate
from models.schemas import CandidateOut, CandidateSummaryOut

router = APIRouter(prefix="/candidates", tags=["candidates"])


@router.get("", response_model=list[CandidateSummaryOut])
def list_candidates(db: Session = Depends(get_db)):
    """All screened candidates, most recently scored first."""
    return db.query(Candidate).order_by(desc(Candidate.overall_score)).all()


@router.get("/{candidate_id}", response_model=CandidateOut)
def get_candidate(candidate_id: int, db: Session = Depends(get_db)):
    candidate = db.get(Candidate, candidate_id)
    if candidate is None:
        raise HTTPException(404, "Candidate not found.")
    return candidate
