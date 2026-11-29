# Three-Tier FastAPI Backend

FastAPI backend for the Kubernetes three-tier application assignment.

## Prerequisites
- Python 3.11 or later
- PostgreSQL running and reachable
- Docker (optional, for container build)

## Create the database
Create a PostgreSQL database named `three_tier_db`. The application creates the `users` table when it starts.

## Windows PowerShell setup

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt

$env:DB_HOST = "localhost"
$env:DB_PORT = "5432"
$env:DB_NAME = "three_tier_db"
$env:DB_USER = "admin"
$env:DB_PASSWORD = "change-me"

uvicorn app.main:app --reload
```

Open http://127.0.0.1:8000/docs for interactive API testing.

## Endpoints
- `GET /` - application status
- `GET /health` - application health
- `GET /db-health` - PostgreSQL connectivity
- `POST /users` - create a user
- `GET /users` - list users
- `GET /users/{user_id}` - get one user

## Build the Docker image

```powershell
docker build -t three-tier-backend:v1 .
```

Do not commit real passwords or `.env` files. In Kubernetes, inject credentials from a Secret and set `DB_HOST` to the PostgreSQL Service DNS name.
