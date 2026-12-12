import os
import json
import logging
import traceback
import openai
from openai import AsyncOpenAI
from fastapi import HTTPException
from app.core.prompts import SYSTEM_INSTRUCTIONS
from app.schemas.pydantic_models import ProjectResponse
from app.core.similar_logic import find_similar_notes

client = AsyncOpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)
MODEL_ID = os.getenv("LLM_MODEL", "openai/gpt-oss-120b")

async def get_project_tasks(userid: str, prompt: str, skip_similarity: bool):
    try: 
        context_string = ""
        
        # 1. THE GATEKEEPER: Check if we need to search the "Second Brain"
        if not skip_similarity:
            try:
                # Passes the arguments exactly as defined in your new find_similar_notes function
                past_projects = await find_similar_notes(userid=userid, prompt=prompt)
                
                # Distill the memory into a token-efficient string
                if past_projects:
                    context_string = "\n### RELATED PAST PROJECTS FROM YOUR SECOND BRAIN:\n"
                    for proj in past_projects:
                        match_percentage = f"{proj.get('similarity', 0) * 100:.1f}%"
                        context_string += f"- **Project**: {proj.get('title')} ({match_percentage} Match)\n"
                        context_string += f"  - **Context**: {proj.get('note_content')}\n"
                        context_string += f"  - **Completed Tasks**: {proj.get('task_list') if proj.get('task_list') else 'None'}\n\n"
                else:
                    context_string = "\n[Context Memory: No matching past roadmaps found above the 0.50 threshold. Proceeding fresh.]\n"
                    
            except Exception as sim_err:
                logging.error(f"⚠️ Similarity search bypass due to error: {sim_err}")
                context_string = ""

        # 2. CONTEXT INJECTION
        # Merges your static rules with the dynamic memory retrieved from pgvector
        dynamic_system_instructions = f"{SYSTEM_INSTRUCTIONS}\n{context_string}"

        # 3. GENERATION VIA GROQ
        response = await client.chat.completions.create(
            model=MODEL_ID,
            messages=[
                {"role": "system", "content": dynamic_system_instructions},
                {"role": "user", "content": f"Goal: {prompt}"}
            ],
            response_format={"type": "json_object"},  
            temperature=0.3,  
            max_tokens=4096,
            # gpt-oss models spend output tokens on reasoning first; keep that short.
            **({"reasoning_effort": "low"} if "gpt-oss" in MODEL_ID else {}),
        )

        content = response.choices[0].message.content
        if not content:
            raise ValueError("Empty response from Groq")

        # 4. VALIDATION & DELIVERY
        raw_data = json.loads(content)
        validated_data = ProjectResponse(**raw_data)
        
        result_payload = validated_data.model_dump()
        result_payload["userId"] = userid 
        
        return result_payload
 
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