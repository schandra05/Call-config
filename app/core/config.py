from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    FIREBASE_WEB_API_KEY: str
    FIREBASE_SERVICE_ACCOUNT_PATH: str = "serviceAccountKey.json"

    # Comma-separated domains, e.g. "gmail.com,company.com"
    ALLOWED_EMAIL_DOMAINS: str = "gmail.com"
    FRONTEND_ORIGINS: str = "http://localhost:5173,http://localhost:3000"

    @property
    def allowed_domains_set(self) -> set[str]:
        return {d.strip().lower() for d in self.ALLOWED_EMAIL_DOMAINS.split(",") if d.strip()}

    @property
    def frontend_origins_list(self) -> list[str]:
        return [o.strip() for o in self.FRONTEND_ORIGINS.split(",") if o.strip()]

settings = Settings()
