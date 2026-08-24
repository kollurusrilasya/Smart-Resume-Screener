from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Central app configuration, loaded from environment / .env.

    Kept as a single source of truth so routers and services never
    read os.environ directly.
    """

    app_name: str = "Smart Resume Screener API"
    cors_origins: list[str] = ["http://localhost:5173"]

    gemini_api_key: str = ""
    gemini_model: str = "gemini-1.5-flash"
    # Resolved relative to backend/ (where uvicorn is run from), so this
    # points at the shared /database folder at the project root.
    database_url: str = "sqlite:///../database/resume_screener.db"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


@lru_cache
def get_settings() -> Settings:
    return Settings()
