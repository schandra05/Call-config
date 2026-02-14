# Call Tracker Backend (FastAPI + Firebase)

This backend uses a real-world-ish FastAPI project structure and supports:

- Register user (email + password) using **Firebase Authentication**
- Store user profile (email/name/role/isActive) in **Cloud Firestore**
- Login using Firebase Auth REST API and return `idToken` + profile
- `/me` endpoint to verify token and return current user

## Important note about “storing username and password”
- Password is **NOT** stored in Firestore.
- Password is stored securely in **Firebase Authentication** (this is the correct real-world approach).
- Firestore stores only profile fields like role/name.

## Setup

### 1) Create venv + install
```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
```

### 2) Add Firebase credentials
Place your Firebase service account JSON in the project root and rename it:
`serviceAccountKey.json`

Edit `.env` and set:
- `FIREBASE_WEB_API_KEY=...`
- `FIREBASE_SERVICE_ACCOUNT_PATH=serviceAccountKey.json`

### 3) Run
```powershell
uvicorn app.main:app --reload --port 8080
```

Swagger:
- http://127.0.0.1:8080/docs

## Endpoints
- POST `/api/v1/auth/register`
- POST `/api/v1/auth/login`
- GET  `/api/v1/auth/me`

## Firestore
Collection: `users`
Document ID: Firebase `uid`
Example document:
```json
{
  "email": "someone@gmail.com",
  "name": "Someone",
  "role": "agent",
  "isActive": true
}
```
