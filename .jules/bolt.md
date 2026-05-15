## 2024-05-15 - Prisma Connection Pooling in FastAPI
**Learning:** Instantiating `Prisma()` per-file or per-request in a FastAPI application bypasses the connection pool and creates a significant performance bottleneck by connecting and disconnecting on every request.
**Action:** Use a global singleton `Prisma` instance defined in a central module (e.g., `app.core.db.prisma_client`) and manage its connection lifecycle via the FastAPI application `lifespan` context manager. All utility modules should import this global instance.
