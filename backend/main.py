import json
import os
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI

BASE_DIR = Path(__file__).resolve().parent
profile = json.loads((BASE_DIR / "profile.json").read_text(encoding="utf-8"))
projects = json.loads((BASE_DIR / "projects.json").read_text(encoding="utf-8"))

app = FastAPI(title="Portfolio AI Assistant")

allowed_origins = os.getenv("FRONTEND_ORIGIN", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

class ChatRequest(BaseModel):
    question: str

@app.get("/health")
def health():
    return {"status": "ok", "service": "portfolio-ai"}

@app.post("/api/chat")
def chat(request: ChatRequest):
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(status_code=503, detail="AI service is not configured yet.")

    client = OpenAI(api_key=api_key)
    knowledge = json.dumps({"profile": profile, "projects": projects}, ensure_ascii=False, indent=2)
    instructions = (
        "You are the professional portfolio assistant for the candidate described in the supplied data. "
        "Answer recruiter questions clearly, professionally and concisely. Use only facts in the supplied data. "
        "Do not invent employers, dates, project outcomes, metrics, responsibilities or certifications. "
        "If the data does not contain an answer, say that the portfolio does not specify it. "
        "Refer to the candidate in third person unless the question clearly asks for a first-person draft."
    )
    try:
        response = client.responses.create(
            model=os.getenv("OPENAI_MODEL", "gpt-4.1-mini"),
            instructions=instructions + "\n\nPORTFOLIO KNOWLEDGE:\n" + knowledge,
            input=request.question,
        )
        return {"answer": response.output_text}
    except Exception as exc:
        raise HTTPException(status_code=502, detail="Unable to generate an answer right now.") from exc
