# AI Service (Python / FastAPI)

Handles everything AI/ML for the app: RAG retrieval, the assistant's
tool-calling logic, and the workout recommendation model. Kept separate from
the Next.js app so the AI/ML side is real, learnable Python — not just API
route glue.

## Structure
- app/routes  - FastAPI endpoints the Next.js app calls (e.g. /assistant/ask)
- app/rag     - chunking, embedding, retrieval logic
- app/agent   - tool definitions + orchestration for the assistant
- app/ml      - the workout/recommendation model

## Model provider
Using Groq's free API tier (Llama/Mistral models) — see .env.example.
Swap providers later by changing the client in one place if needed.

## Run locally
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
