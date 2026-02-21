from pydantic import BaseModel, Field
from typing import Literal

LeadStatus = Literal["New", "Contacted", "Qualified", "Converted", "Lost"]

class LeadCreate(BaseModel):
    name: str = Field(min_length=1)
    phone: str = Field(min_length=5)
    status: LeadStatus = "New"

class LeadOut(BaseModel):
    id: str
    name: str
    phone: str
    status: LeadStatus
    createdAt: str
    createdBy: str