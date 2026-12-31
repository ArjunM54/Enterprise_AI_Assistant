
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import health, documents, chat



app = FastAPI(
    title="Enterprise AI Knowledge Assistant",
    description="Backend API for our Enterprise AI Assistant",
    version="1.0.0"
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API Routes
app.include_router(health.router)
app.include_router(documents.router)
app.include_router(chat.router)


@app.get("/")
def home():
    return {
        "message": "Welcome to Enterprise AI Knowledge Assistant!"
    }
