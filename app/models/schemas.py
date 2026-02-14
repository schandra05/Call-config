from pydantic import BaseModel, EmailStr, Field

class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1)
    name: str = Field(default="")
    role: str = Field(default="agent")  # agent/manager/admin

class RegisterResponse(BaseModel):
    uid: str
    email: EmailStr
    role: str
    name: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1)

class LoginResponse(BaseModel):
    token: str
    uid: str
    email: EmailStr
    role: str
    name: str

class MeResponse(BaseModel):
    uid: str
    email: str
    role: str
    name: str
    isActive: bool
