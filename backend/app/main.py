from fastapi import FastAPI

app = FastAPI(
    title = "Enterprise AI Knowledge Assistant",
    description="Backend API for our Enterprise AI Assistant",
    version = "1.0.0"
)

@app.get("/")
def home():
    return {
        "message" : "Welcome to Enterprise AI Knoledge Assistant!"
    }
    
@app.get("/api/health")
def health_check():
    return {
        "status":"healthy",
        "message":"Backend is running successfully"
    }