from fastapi import HTTPException
from app.core.config import settings
from app.services.firebase import get_db

USERS_COLLECTION = "users"

def validate_email_domain(email: str) -> None:
    allowed = settings.allowed_domains_set
    if not allowed:
        return
    domain = email.split("@")[-1].lower()
    if domain not in allowed:
        raise HTTPException(status_code=400, detail="Email domain not allowed")

def get_user_profile(uid: str) -> dict | None:
    db = get_db()
    doc = db.collection(USERS_COLLECTION).document(uid).get()
    return doc.to_dict() if doc.exists else None

def upsert_user_profile(uid: str, email: str, name: str, role: str, is_active: bool = True) -> None:
    db = get_db()
    db.collection(USERS_COLLECTION).document(uid).set({
        "email": email,
        "name": name,
        "role": role,
        "isActive": is_active,
    }, merge=True)
