from fastapi import FastAPI
from app.core.cors import add_cors
from app.api.v1.api import api_router
from app.services.firebase import init_firebase

def create_app() -> FastAPI:
    app = FastAPI(title="Call Tracker Backend", version="1.0.0")

    # Firebase Admin init (Firestore + token verification)
    init_firebase()

    # CORS (so React can call backend)
    add_cors(app)

    # Routers
    app.include_router(api_router, prefix="/api/v1")

    @app.get("/health")
    def health():
        return {"status": "ok"}

    return app

app = create_app()
