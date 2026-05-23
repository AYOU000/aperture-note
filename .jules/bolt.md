## 2024-05-23 - Prisma Connection Pooling in FastAPI
**Learning:** Reconnecting to the Prisma database per request acts as a massive performance bottleneck. The application was repeatedly opening and closing connections inside the `generation_logic.py` and `similar_logic.py` methods instead of relying on a single, global connection.
**Action:** Always maintain a single global instance of `Prisma()` in a centralized module (e.g., `app/core/db.py`) and manage its lifecycle via the FastAPI `lifespan` context manager in `main.py` rather than locally in the business logic layer.
