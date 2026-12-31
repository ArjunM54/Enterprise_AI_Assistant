
from sqlalchemy import Column, String, BigInteger, DateTime, func


from app.database.database import Base


class Document(Base):

    __tablename__ = "documents"

    # Unique document identifier
    id = Column(
        String(36),
        primary_key=True,
        index=True
    )

    # Original uploaded filename
    original_filename = Column(
        String(255),
        nullable=False
    )

    # UUID-based filename stored in backend/documents/
    stored_filename = Column(
        String(255),
        unique=True,
        nullable=False
    )

    # File extension
    file_extension = Column(
        String(10),
        nullable=False
    )

    # File size in bytes
    file_size = Column(
        BigInteger,
        nullable=False
    )

    # Document upload timestamp
    uploaded_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )

    # Document processing status
    status = Column(
        String(30),
        default="uploaded",
        nullable=False
    )
