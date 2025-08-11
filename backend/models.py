from sqlalchemy import Column, Integer, String, Text, TIMESTAMP, func, ForeignKey
from sqlalchemy.orm import relationship
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(255), unique=True, nullable=False, index=True)
    password = Column(String(255), nullable=False)
    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now(), nullable=False)

    # Relationship to Blog
    blogs = relationship(
        "Blog",
        back_populates="user",
        cascade="all, delete-orphan"
    )


class Blog(Base):
    __tablename__ = "blogs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    summary = Column(Text, nullable=False)
    content = Column(Text, nullable=False)
    tags = Column(String(255), nullable=True)  # comma-separated tags
    image = Column(String(255), nullable=True)  # file path or URL
    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now(), nullable=False)

    # Link to user
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    user = relationship("User", back_populates="blogs")
