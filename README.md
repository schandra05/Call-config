# Call Tracker Backend (FastAPI + Firebase)

[![Git Monitoring Dashboards](https://github.com/metaachi/Call-config/actions/workflows/git-monitoring-dashboards.yml/badge.svg)](https://github.com/metaachi/Call-config/actions/workflows/git-monitoring-dashboards.yml)

This backend uses a real-world-ish FastAPI project structure and supports:

- Register user (email + password) using **Firebase Authentication**
- Store user profile (email/name/role/isActive) in **Cloud Firestore**
- Login using Firebase Auth REST API and return `idToken` + profile
- `/me` endpoint to verify token and return current user

## Important note about “storing username and password”
- Password is **NOT** stored in Firestore.
- Password is stored securely in **Firebase Authentication** (this is the correct real-world approach).
- Firestore stores only profile fields like role/name.

## Git dashboards for monitoring

- **GitHub Actions dashboard**: use the badge above or go to the `Actions` tab and open the `Git Monitoring Dashboards` workflow to see backend tests, coverage artifact, and frontend build status for each commit and pull request.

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
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
