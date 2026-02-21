from fastapi import APIRouter
from app.api.v1.endpoints import auth, leads  # ✅ add leads here

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(leads.router, prefix="/leads", tags=["leads"])
