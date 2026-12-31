from pathlib import Path
from uuid import uuid4


# Supported document formats
ALLOWED_EXTENSIONS = {".pdf", ".docx", ".xlsx", ".txt"}

# Maximum upload size: 10 MB
MAX_FILE_SIZE = 20 * 1024 * 1024

# backend/documents directory
BASE_DIR = Path(__file__).resolve().parents[2]
DOCUMENTS_DIR = BASE_DIR / "documents"


def save_document(filename: str, content: bytes):

    # Get file extension
    extension = Path(filename).suffix.lower()

    # Validate file format
    if extension not in ALLOWED_EXTENSIONS:
        raise ValueError("Unsupported file format")

    # Validate file size
    if len(content) > MAX_FILE_SIZE:
        raise ValueError("File size must be below 10 MB")

    # Prevent empty uploads
    if not content:
        raise ValueError("Uploaded file is empty")

    # Create documents folder if it doesn't exist
    DOCUMENTS_DIR.mkdir(parents=True, exist_ok=True)

    # Generate a unique filename
    document_id = str(uuid4())
    stored_filename = document_id + extension

    # Save file
    file_path = DOCUMENTS_DIR / stored_filename
    file_path.write_bytes(content)

    return {
        "document_id": document_id,
        "filename": filename,
        "file_type": extension,
        "size_bytes": len(content),
        "stored_filename": stored_filename
    }
    
def get_all_documents():

    documents = []

    # Check whether the documents folder exists
    if not DOCUMENTS_DIR.exists():
        return documents

    # Read all stored files
    for file_path in DOCUMENTS_DIR.iterdir():

        if file_path.is_file():

            documents.append({
                "document_id": file_path.stem,
                "filename": file_path.name,
                "file_type": file_path.suffix.lower(),
                "size_bytes": file_path.stat().st_size
            })

    return documents

def delete_document(document_id: str):

    # Check each supported file extension
    for extension in ALLOWED_EXTENSIONS:

        file_path = DOCUMENTS_DIR / f"{document_id}{extension}"

        if file_path.exists() and file_path.is_file():

            file_path.unlink()

            return True

    return False