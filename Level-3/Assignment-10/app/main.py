
from fastapi import FastAPI

app = FastAPI(
    title="CI/CD Kubernetes Demo",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "FastAPI deployed successfully using GitLab CI/CD"
    }

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/version")
def version():
    return {"version": "1.0.0"}
