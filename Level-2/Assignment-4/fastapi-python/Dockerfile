
FROM python:3.14.4

WORKDIR /app

# Python environment variables
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    VIRTUAL_ENV=/app/.venv \
    PATH="/app/.venv/bin:$PATH" \
    DOCKER_ENV=true

# Create Python virtual environment
RUN python -m venv /app/.venv
RUN python -m venv /app/.venv

# Copy requirements file
COPY requirements.txt .

# Upgrade pip and install dependencies inside virtual environment
RUN python -m pip install --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Copy application source code
COPY app ./app

# Expose FastAPI port
EXPOSE 8000

# Start FastAPI application
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
