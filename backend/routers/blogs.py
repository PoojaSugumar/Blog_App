from fastapi import APIRouter, Depends, UploadFile, Form, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Blog, User
from routers.auth import get_current_user
import shutil
import os
from datetime import datetime
import traceback

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/api/blogs")
def create_blog(
    title: str = Form(...),
    summary: str = Form(None),
    content: str = Form(...),
    tags: str = Form(None),
    image: UploadFile = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    try:
        print(f"[DEBUG] Creating blog for user={current_user}")
        print(f"[DEBUG] Received title={title}, summary={summary}, tags={tags}")

        image_path = None
        if image:
            print(f"[DEBUG] Received image file: {image.filename}")
            file_ext = image.filename.split(".")[-1]
            file_name = f"{datetime.utcnow().timestamp()}.{file_ext}"
            file_path = os.path.join(UPLOAD_DIR, file_name)
            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(image.file, buffer)
            image_path = file_path
            print(f"[DEBUG] Image saved to {image_path}")

        
        blog = Blog(
            title=title,
            summary=summary,
            content=content,
            tags=tags,
            image=image_path,              
            owner_id=current_user.id
     
        )

        db.add(blog)
        db.commit()
        db.refresh(blog)
        print(f"[DEBUG] Blog created successfully with ID={blog.id}")

        return blog

    except Exception as e:
        print("[ERROR] Failed to create blog:", str(e))
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))
