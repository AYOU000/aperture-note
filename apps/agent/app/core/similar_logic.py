import os
from prisma import Prisma
from app.core.note_vector import get_note_vector

async def find_similar_notes(userid: str, prompt: str):

    vector_resp = await get_note_vector(prompt)
    query_vector = vector_resp["embedding"]

    vector_str = f"[{','.join(map(str, query_vector))}]"

    db = Prisma()
    await db.connect()

    try:
        results = await db.query_raw(
        '''
        SELECT 
        p.id, 
        p.title, 
        p.description AS summary,
        n.content AS note_content,
        (SELECT STRING_AGG(t.title, ', ') FROM "Task" t WHERE t."projectId" = p.id) AS task_list,
        1 - (n.embedding <=> %s::vector) AS similarity
        FROM "Note" n
        JOIN "Project" p ON n."projectId" = p.id
        WHERE p."userId" = %s 
        AND (1 - (n.embedding <=> %s::vector)) > 0.7
        ORDER BY n.embedding <=> %s::vector ASC
        LIMIT 2;
        ''',
        vector_str, userid, vector_str, vector_str )
        return results        
    except Exception as e:
        print(f"❌ Similarity search failed: {e}")
        return []
    finally:
        await db.disconnect() 