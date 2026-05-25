## 2024-05-25 - Python Agent Prisma Connection Pooling
**Learning:** Re-instantiating `Prisma()` and calling `.connect()`/`.disconnect()` on every API request in a FastAPI application destroys connection pooling, leading to substantial latency for database queries.
**Action:** Created a singleton Prisma client in `db.py` and managed its connection via the FastAPI `lifespan` context manager in `main.py` to ensure a persistent, pooled connection across all requests.
