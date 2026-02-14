import firebase_admin
from firebase_admin import credentials, firestore
from app.core.config import settings

_db = None

def init_firebase():
    global _db
    if firebase_admin._apps:
        _db = firestore.client()
        return

    cred = credentials.Certificate(settings.FIREBASE_SERVICE_ACCOUNT_PATH)
    firebase_admin.initialize_app(cred)
    _db = firestore.client()

def get_db():
    global _db
    if _db is None:
        init_firebase()
    return _db
