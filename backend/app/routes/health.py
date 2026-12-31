
from fastapi import APIRouter

router = APIRouter(
    tags=["Health"]
)


@router.get("/api/health")
def health_check():

    return {
        "status": "healthy",
        "message": "Backend is running successfully"
    }
