from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Prototype Backend",
    description="FastAPI Backend for Truc Nguyen's Knowledge Graph Prototype",
    version="1.0.0"
)

# Configure CORS
# Next.js frontend usually runs on port 3000, so we allow it explicitly, along with wildcards for local dev
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to the Prototype API! The BMAD Method is initialized."}

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "backend",
        "database": "disconnected"  # Placeholder until database is connected
    }

@app.get("/api/knowledge-graph")
async def get_mock_graph():
    # Placeholder endpoint to return mock knowledge graph data
    return {
        "nodes": [
            {"id": "1", "label": "AI Agents", "group": "technology"},
            {"id": "2", "label": "BMAD Method", "group": "methodology"},
            {"id": "3", "label": "FastAPI", "group": "backend"},
            {"id": "4", "label": "Next.js", "group": "frontend"},
        ],
        "edges": [
            {"source": "1", "target": "2", "label": "implements"},
            {"source": "2", "target": "3", "label": "utilizes"},
            {"source": "2", "target": "4", "label": "utilizes"},
        ]
    }
