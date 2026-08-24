from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from core.config import get_settings
from core.database import init_db
from routers import candidates, health, resumes

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    description="Parses resumes, compares them against a job description, "
    "and returns explainable AI match scores.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    init_db()


app.include_router(health.router, prefix="/api")
app.include_router(resumes.router, prefix="/api")
app.include_router(candidates.router, prefix="/api")

# Search/filter query params on GET /candidates, and the dashboard UI
# that consumes them, are added in Phase 3.


@app.get("/")
def root():
    return {"message": "Smart Resume Screener API is running. See /docs for endpoints."}
