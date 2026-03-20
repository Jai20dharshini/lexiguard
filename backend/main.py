from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from engine.vector_store import vector_db
from engine.rag_pipeline import generate_legal_guidance
import os

app = FastAPI(title="LexiGuard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class LegalQuery(BaseModel):
    query: str

@app.on_event("startup")
async def startup_event():
    data_path = os.path.join(os.path.dirname(__file__), "data/legal_docs.json")
    vector_db.initialize(data_path)

@app.post("/analyze")
async def analyze_case(payload: LegalQuery):
    result = generate_legal_guidance(payload.query)
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)