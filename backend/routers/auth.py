import os
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from jose import jwt, JWTError
from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

import models, schemas
from database import get_db

load_dotenv()

router = APIRouter(prefix="/api/auth", tags=["auth"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
SECRET_KEY = os.getenv("JWT_SECRET", "change-this")
print("[DEBUG] SECRET_KEY loaded:", SECRET_KEY)
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 60))

security = HTTPBearer()

def create_access_token(subject: str, expires_delta: timedelta | None = None):
    to_encode = {"sub": str(subject)}
    expire = datetime.now(timezone.utc) + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    token = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    print(f"[DEBUG] Created token for user_id={subject}")
    return token

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    token = credentials.credentials
    print(f"[DEBUG] Received token: {token}")

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        print("[DEBUG] JWT payload decoded:", payload)
        sub = payload.get("sub")
        if not sub:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token payload")

        user = db.query(models.User).filter(models.User.id == int(sub)).first()
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")

        return user

    except JWTError as e:
        print("[ERROR] JWT decoding error:", e)
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")


@router.post("/signup", status_code=201)
def signup(payload: schemas.UserCreate, db: Session = Depends(get_db)):
    print(f"[DEBUG] Signup attempt for email={payload.email}")
    existing = db.query(models.User).filter(models.User.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed = pwd_context.hash(payload.password)
    user = models.User(name=payload.name, email=payload.email, password=hashed)
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(subject=str(user.id))
    user_out = schemas.UserOut.model_validate(user, from_attributes=True)
    return {"token": token, "user": user_out}


@router.post("/login")
def login(payload: schemas.LoginSchema, db: Session = Depends(get_db)):
    print(f"[DEBUG] Login attempt for email={payload.email}")
    user = db.query(models.User).filter(models.User.email == payload.email).first()
    if not user or not pwd_context.verify(payload.password, user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token(subject=str(user.id))
    user_out = schemas.UserOut.model_validate(user, from_attributes=True)
    return {"token": token, "user": user_out}


@router.get("/me")
def me(current_user: models.User = Depends(get_current_user)):
    print(f"[DEBUG] /me called for user_id={current_user.id}")
    user_out = schemas.UserOut.model_validate(current_user, from_attributes=True)
    return {"user": user_out}
