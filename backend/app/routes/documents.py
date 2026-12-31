from fastapi import APIRouter, UploadFile, File, HTTPException


from app.services.document_service import (
    save_document,
    get_all_documents,
    delete_document
)

router = APIRouter(
    prefix="/api/documents",
    tags=["Documents"]
)


@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):

    try:

        # Read uploaded file
        content = await file.read()

        # Save and validate document
        result = save_document(file.filename or "", content)

        return {
            "status": "success",
            "message": "Document uploaded successfully",
            "document": result
        }

    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    finally:

        await file.close()
        
@router.get("/")
def list_documents():

    documents = get_all_documents()

    return {
        "status": "success",
        "total_documents": len(documents),
        "documents": documents
    }
    
@router.delete("/{document_id}")
def remove_document(document_id: str):

    try:
        result = delete_document(document_id)

        if not result:
            raise HTTPException(
                status_code=404,
                detail="Document not found"
            )

        return {
            "status": "success",
            "message": "Document deleted successfully",
            "document_id": document_id
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to delete document"
        )