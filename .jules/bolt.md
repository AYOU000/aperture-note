## 2024-05-19 - Fast API Prisma Connection Pooling
**Learning:** In the FastAPI agent (`apps/agent`), instantiating a new `Prisma()` client per file/module and connecting/disconnecting on every request kills connection pooling and severely impacts performance.
**Action:** Use a single, global `Prisma` instance (e.g., in `app/core/db.py`) and manage its lifecycle (connect/disconnect) in the main FastAPI app `lifespan` context manager.
