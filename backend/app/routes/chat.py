from fastapi import APIRouter
from pydantic import BaseModel, Field


router = APIRouter(
    prefix="/api/chat",
    tags=["Chat"]
)


# Request structure
class ChatRequest(BaseModel):

    message: str = Field(
        ...,
        min_length=1,
        max_length=5000
    )


# Response structure
class ChatResponse(BaseModel):

    user_message: str
    assistant_message: str
    status: str


@router.post("/message", response_model=ChatResponse)
def chat_message(request: ChatRequest):

    user_message = request.message.strip()

    return {
        "user_message": user_message,
        "assistant_message": (
            "Your message was received successfully. "
            "AI response generation will be implemented later."
        ),
        "status": "success"
    }