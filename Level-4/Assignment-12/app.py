from fastapi import FastAPI
from fastapi.responses import JSONResponse
import os
import socket

app = FastAPI()

@app.get("/")
def home():
    return {
        "message": "Kubernetes HA Application",
        "hostname": socket.gethostname(),
        "pod_name": os.getenv("HOSTNAME")
    }

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/ready")
def ready():
    return {"status": "ready"}