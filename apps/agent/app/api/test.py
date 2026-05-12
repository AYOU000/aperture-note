from fastapi import APIRouter
from app.core.similar_logic import find_similar_notes

router = APIRouter()

@router.get("/similar")
async def test_similar(userid: str, prompt: str):
    result = await find_similar_notes(userid, prompt)
    return {"count": len(result), "results": result}