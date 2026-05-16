## 2024-05-16 - [FastAPI Prisma Connection Pooling Bottleneck]
**Learning:** The application was instantiating `Prisma()` locally inside multiple modules (`similar_logic.py` and `generation_logic.py`) and repeatedly calling `.connect()` and `.disconnect()` on every single request. This destroyed connection pooling, creating a massive performance bottleneck on the database.
**Action:** Always use a single global Prisma client instance (e.g., in a `db.py` core module) and manage its connection lifespan strictly within the FastAPI `lifespan` context manager in `main.py`.
