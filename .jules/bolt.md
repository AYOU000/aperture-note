## 2024-05-14 - [Avoid Per-Request Database Connection Overheads in Agent]
**Learning:** Instantiating and disconnecting Prisma clients on every request in FastAPI endpoints completely destroys connection pooling. This architectural bottleneck introduces significant latency (50-100ms per request) and spikes database load unnecessarily.
**Action:** Always utilize a global singleton for the Prisma database client and manage its lifecycle via the FastAPI `lifespan` context manager. Share this single instance across all utility modules instead of establishing new connections.
