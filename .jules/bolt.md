## 2026-05-24 - Prisma Connection Overhead
**Learning:** Instantiating new Prisma clients and repeatedly calling `db.connect()` and `db.disconnect()` on per-request operations in FastAPI significantly degrades performance and causes DB connection overhead or parallel request blocking.
**Action:** Always utilize a singleton Prisma instance managed via the FastAPI lifespan context manager to preserve connection pooling.
