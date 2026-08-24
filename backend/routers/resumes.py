import json

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy.orm import Session

from core.database import get_db
from models.candidate import Candidate
from models.schemas import CandidateOut
from services import scoring
from services.gemini_client import GeminiConfigError
from services.parser import UnsupportedFileError

router = APIRouter(prefix="/resumes", tags=["resumes"])

MAX_FILES = 20


@router.post("/analyze", response_model=list[CandidateOut])
async def analyze_resumes(
    job_description: str = Form(..., min_length=20),
    files: list[UploadFile] = File(...),
    db: Session = Depends(get_db),
):
    """Parse each uploaded resume, score it against the job description,
    persist the result, and return the scored candidates."""

    if len(files) > MAX_FILES:
        raise HTTPException(400, f"Upload at most {MAX_FILES} resumes at a time.")

    results: list[Candidate] = []

    for upload in files:
        file_bytes = await upload.read()

        try:
            record = scoring.build_candidate_record(
                file_bytes, upload.filename, job_description
            )
        except UnsupportedFileError as exc:
            raise HTTPException(400, str(exc)) from exc
        except GeminiConfigError as exc:
            raise HTTPException(500, str(exc)) from exc
        except json.JSONDecodeError as exc:
            raise HTTPException(
                502, f"AI returned an unexpected response for {upload.filename}."
            ) from exc

        candidate = Candidate(**record)
        db.add(candidate)
        results.append(candidate)

    db.commit()
    for candidate in results:
        db.refresh(candidate)

    return results
