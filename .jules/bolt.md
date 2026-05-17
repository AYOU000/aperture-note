## 2025-05-17 - [Global Connection Pool Optimization in FastAPI Agent]
**Learning:** Instantiating `Prisma()` inside each route or logic module creates a new connection pool for every request, rapidly exhausting connections and drastically slowing down database operations (or failing completely) in concurrent workloads.
**Action:** Use a single, globally initialized `Prisma()` connection pool instance (e.g., in a `db.py` module) and reuse it across all modules to manage database connections properly and efficiently.
