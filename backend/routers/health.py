from fastapi import APIRouter

router = APIRouter(tags=["health"])


@router.get("/health")
def health_check():
    """Simple liveness probe used by the frontend and by CI."""
    return {"status": "ok", "service": "smart-resume-screener-api"}
