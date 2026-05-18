## 2024-05-18 - Prisma Connection Pooling Overhead
**Learning:** Instantiating `Prisma()` and explicitly calling `.connect()` and `.disconnect()` inside request handlers drops the connection pool constantly and creates severe overhead (N+1 connection problem) for every request, which completely negates the performance benefits of a persistent server.
**Action:** Always utilize a global singleton connection instance (e.g., initialized during FastAPI's `lifespan`) and import that global instance inside logic handlers to maximize connection pooling reuse.
