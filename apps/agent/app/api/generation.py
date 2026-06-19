from fastapi import APIRouter
from pydantic import BaseModel
from app.core.generation_logic import get_project_tasks

router = APIRouter()

class UserPrompt(BaseModel):
    userid: str
    prompt: str
    skip_similarity: bool = False

@router.post("/generate")
async def handle_prompt(data: UserPrompt):
    result = await get_project_tasks(data.userid, data.prompt, data.skip_similarity)
    return result