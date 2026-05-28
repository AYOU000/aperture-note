import os
import httpx
import uvicorn
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from fastapi import FastAPI, Response
from fastapi.middleware.cors import CORSMiddleware
from app.api.generation import router as generation_router
from app.api.embed import router as handle_embedding
from app.core import note_vector
from app.core.db import prisma_client
from app.api.test import router as test_router


load_dotenv()

AGENT_PORT = int(os.getenv("AGENT_PORT", "8000"))
SERVER_URL = os.getenv("SERVER_URL", "")
DEBUG = os.getenv("DEBUG", "False").lower() == "true"

if not SERVER_URL:
    raise RuntimeError("SERVER_URL must be set before starting the server")


@asynccontextmanager
async def lifespan(app: FastAPI):
    # ⚡ Bolt Optimization:
    # Manage the Prisma connection globally in the FastAPI lifespan.
    # This ensures a single connection pool is reused across all requests,
    # avoiding connection overhead per request.
    await prisma_client.connect()
    app.state.http_client = httpx.AsyncClient(timeout=httpx.Timeout(60.0))
    yield
    await prisma_client.disconnect()
    await app.state.http_client.aclose()
    await note_vector.client.aclose()


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[SERVER_URL],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

app.include_router(generation_router, prefix="/ai", tags=["Agent Logic"])
app.include_router(handle_embedding, prefix="/embed", tags=["Embedding Logic"])
app.include_router(test_router, prefix="/test", tags=["Testing"])


@app.get("/health")
async def health_check():
    try:
        api_key = os.getenv("GROQ_API_KEY")
        base_url = os.getenv("LLM_URL", "https://api.groq.com").rstrip("/")

        if not api_key:
            return Response(status_code=503, content="Missing GROQ_API_KEY")

        health_url = f"{base_url}/openai/v1/models"
        response = await app.state.http_client.get(
            health_url,
            headers={"Authorization": f"Bearer {api_key}"},
        )

        if response.status_code == 200:
            return {
                "status": "healthy",
                "llm": "connected",
                "model": "llama-3.3-70b-versatile",
            }

        return Response(
            status_code=503,
            content=f"Groq API error: {response.status_code}",
        )

    except httpx.RequestError as e:
        return Response(status_code=503, content=f"Network error reaching Groq: {e}")
    except Exception as e:
        return Response(status_code=503, content=f"Agent internal error: {e}")


if __name__ == "__main__":
    print("Server starting...")
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=AGENT_PORT,
        reload=DEBUG,
        log_level="debug" if DEBUG else "info",
    )