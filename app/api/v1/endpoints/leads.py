from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException, Header
from firebase_admin import auth as fb_auth

from app.services.firebase import get_db
from app.models.leads import LeadCreate

router = APIRouter()

def require_uid(authorization: str | None) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing Bearer token")
    token = authorization.split(" ", 1)[1].strip()
    try:
        decoded = fb_auth.verify_id_token(token)
        return decoded["uid"]
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")

@router.post("")
def create_lead(payload: LeadCreate, authorization: str | None = Header(default=None)):
    uid = require_uid(authorization)

    db = get_db()
    now = datetime.now(timezone.utc).isoformat()

    doc_ref = db.collection("leads").document()  # auto id
    doc_ref.set({
        "name": payload.name,
        "phone": payload.phone,
        "status": payload.status,
        "createdAt": now,
        "createdBy": uid,
    })

    return {"id": doc_ref.id, "createdAt": now}

@router.get("")
def list_leads(authorization: str | None = Header(default=None)):
    uid = require_uid(authorization)
    db = get_db()

    # Minimal: show leads created by this user
    docs = db.collection("leads").where("createdBy", "==", uid).stream()
    results = []
    for d in docs:
        data = d.to_dict()
        results.append({"id": d.id, **data})
    return results