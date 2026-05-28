# Prototype Backend (FastAPI)

This is the backend service for the Prototype, powered by **FastAPI** and configured with the **BMAD Method**.

## Prerequisites

- Python 3.10+
- `pip` or `uv` package manager

## Quick Start

1. **Create and Activate a Virtual Environment:**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

2. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the FastAPI Server:**
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

The backend API will be available at: [http://localhost:8000](http://localhost:8000)
API Interactive Documentation (Swagger UI): [http://localhost:8000/docs](http://localhost:8000/docs)

## Key Endpoints

- `GET /` - Root welcoming message
- `GET /api/health` - Basic health check of the backend service
- `GET /api/knowledge-graph` - Mock knowledge graph data
