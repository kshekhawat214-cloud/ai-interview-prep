from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "AI Interview Preparation Platform"
    API_V1_STR: str = "/api/v1"
    
    # MongoDB Config
    MONGODB_URL: str
    MONGODB_DB_NAME: str = "ai_interview_db"

    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()
