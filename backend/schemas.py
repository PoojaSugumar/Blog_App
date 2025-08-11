from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


# USER SCHEMAS

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

class LoginSchema(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    created_at: Optional[datetime]

    class Config:
        from_attributes = True 


# BLOG SCHEMAS

class BlogBase(BaseModel):
    title: str
    summary: Optional[str] = None
    content: str
    tags: Optional[List[str]] = [] 


class BlogCreate(BlogBase):
    image_path: Optional[str] = None
    author: str
    author_image: Optional[str] = None


class BlogOut(BlogBase):
    id: int
    title:str
    summary:Optional[str]
    content:str
    image_path: Optional[str] = None
    author: str
    author_image: Optional[str] = None
    tags:List[str]=[]
    created_at: datetime

    class Config:
        from_attributes = True
