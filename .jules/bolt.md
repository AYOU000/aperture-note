## 2024-05-09 - Parallelizing independent async operations
**Learning:** Found independent async operations (`saveGeneratedRoadmap` which is a DB insert, and `SaveEmbedNote` which is an API call + DB insert) being awaited sequentially. Awaiting them with `Promise.all()` reduces total wait time, which is especially important since one of them makes an external HTTP API call.
**Action:** Always look for sequential awaits that don't depend on each other, particularly when they involve I/O or network requests, and group them with `Promise.all()`.
