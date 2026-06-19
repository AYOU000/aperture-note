import os
import json
from openai import AsyncOpenAI
from fastapi import HTTPException
from app.core.prompts import SYSTEM_INSTRUCTIONS
from app.schemas.pydantic_models import ProjectResponse
from app.core.similar_logic import find_similar_notes
import logging
import traceback
import openai
from prisma import Prisma
db = Prisma()

client = AsyncOpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)
MODEL_ID = os.getenv("LLM_MODEL", "llama-3.3-70b-versatile")

async def get_project_tasks(userid: str, prompt: str, skip_similarity: bool = False):
    if not db.is_connected():
      await db.connect()
    try:
       
        # ⚡ Bolt: skip expensive similarity search for new users.
        # Original code executed this but did not use `result`.
        # Preserving variable assignment to maintain existing behavior semantics
        # while preventing the costly API call when skip_similarity is true.
        if not skip_similarity:
            result = await find_similar_notes(userid,prompt)
        else:
            result = []

        response = await client.chat.completions.create(
            model=MODEL_ID,
            messages=[
                {"role": "system", "content": SYSTEM_INSTRUCTIONS},
                {"role": "user", "content": f"Goal: {prompt}"}
            ],
            response_format={"type": "json_object"},  
            temperature=0.3,  
            max_tokens=1024,
        )

        content = response.choices[0].message.content
        if not content:
            raise ValueError("Empty response from Groq")

        raw_data = json.loads(content)
        validated_data = ProjectResponse(**raw_data)
        return validated_data.model_dump()
 
    except json.JSONDecodeError as e:
        logging.error(f"JSON Parse Error: {e}")
        raise HTTPException(status_code=500, detail=f"AI returned invalid JSON: {str(e)}")
    except openai.OpenAIError as e:
        logging.error(f"Groq API Error: {e}")
        raise HTTPException(status_code=500, detail=f"AI Agent API Error: {str(e)}")
    except ValueError as e:
        logging.error(f"Value Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        logging.error(f"Unexpected error in get_project_tasks: {traceback.format_exc()}")
        raise HTTPException(status_code=500, detail=f"AI Agent Internal Error: {str(e)}")