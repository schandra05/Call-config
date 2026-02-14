import requests
from fastapi import APIRouter, HTTPException, Header
from firebase_admin import auth as fb_auth

from app.core.config import settings
from app.models.schemas import LoginRequest, LoginResponse, RegisterRequest, RegisterResponse, MeResponse
from app.services.users import get_user_profile, upsert_user_profile, validate_email_domain

router = APIRouter()

@router.post("/register", response_model=RegisterResponse)
def register(req: RegisterRequest):
    validate_email_domain(req.email)

    try:
        user = fb_auth.create_user(email=req.email, password=req.password)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to create user: {e}")

    # Store profile (NOT password) in Firestore
    upsert_user_profile(
        uid=user.uid,
        email=req.email,
        name=req.name,
        role=req.role,
        is_active=True
    )
    return RegisterResponse(uid=user.uid, email=req.email, role=req.role, name=req.name)

@router.post("/login", response_model=LoginResponse)
def login(req: LoginRequest):
    validate_email_domain(req.email)

    url = f"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key={settings.FIREBASE_WEB_API_KEY}"
    resp = requests.post(url, json={
        "email": req.email,
        "password": req.password,
        "returnSecureToken": True
    })

    if resp.status_code != 200:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    data = resp.json()
    uid = data["localId"]
    token = data["idToken"]

    profile = get_user_profile(uid)

    if profile and profile.get("isActive") is False:
        raise HTTPException(status_code=403, detail="Account disabled")

    return LoginResponse(
        token=token,
        uid=uid,
        email=req.email,
        role=(profile.get("role") if profile else "agent"),
        name=(profile.get("name") if profile else "")
    )

@router.get("/me", response_model=MeResponse)
def me(authorization: str | None = Header(default=None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing Bearer token")

    token = authorization.split(" ", 1)[1].strip()
    try:
        decoded = fb_auth.verify_id_token(token)
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")

    uid = decoded.get("uid")
    profile = get_user_profile(uid) or {}

    return MeResponse(
        uid=uid,
        email=profile.get("email", decoded.get("email", "")),
        role=profile.get("role", "agent"),
        name=profile.get("name", ""),
        isActive=profile.get("isActive", True),
    )
