import os
from app.core.note_vector import get_note_vector
from app.db.db import prisma_db as db
async def find_similar_notes(userid: str, prompt: str):

    vector_resp = await get_note_vector(prompt)
    query_vector = vector_resp["embedding"]

    vector_str = f"[{','.join(map(str, query_vector))}]"
    try:
        results = await db.query_raw(
        '''
        SELECT 
        p.id, 
        p.title, 
        p.description AS summary,
        n.content AS note_content,
        (SELECT STRING_AGG(t.title || ' [' || t.status || ']', ', ') 
        FROM "Task" t 
        WHERE t."projectId" = p.id) AS task_list,
        1 - (n.embedding <=> $1::vector) AS similarity
        FROM "Note" n
        JOIN "Project" p ON n."projectId" = p.id
        WHERE p."userId" = $2 
        AND (1 - (n.embedding <=> $1::vector)) > 0.50
        ORDER BY n.embedding <=> $1::vector ASC
        LIMIT 2;
        ''',
        vector_str, userid )
        return results        
    except Exception as e:
        print(f"❌ Similarity search failed: {e}")
        return []