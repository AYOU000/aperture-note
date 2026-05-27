## 2024-03-24 - [Database Connection Overhead]
**Learning:** Instantiating `Prisma()` and calling `connect()`/`disconnect()` on every request in the FastAPI agent (`generation_logic.py`, `similar_logic.py`) causes significant performance overhead and prevents connection pooling.
**Action:** Use a global singleton Prisma instance initialized during the application lifespan context manager to share connections across all requests.
