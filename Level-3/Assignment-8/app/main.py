from fastapi import FastAPI
import os

app = FastAPI(
    title="Helm FastAPI Application",
    version="1.0.0"
)

ENVIRONMENT = os.getenv("ENVIRONMENT", "dev")

@app.get("/")
def home():
    return {
        "message": "FastAPI application running on Kubernetes",
        "environment": ENVIRONMENT
    }

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/info")
def info():
    return {
        "application": "FastAPI",
        "environment": ENVIRONMENT
    }