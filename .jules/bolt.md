## $(date +%Y-%m-%d) - [Optimize sequential await calls]
**Learning:** In the Node.js backend, independent asynchronous operations (like DB inserts and external API calls) were being executed sequentially, adding unnecessary latency.
**Action:** Used `Promise.all()` to run independent promises concurrently, effectively parallelizing operations and reducing total latency to `max(Time(A), Time(B))` rather than `Time(A) + Time(B)`.
