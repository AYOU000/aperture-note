## 2024-07-02 - Prisma PostgreSQL Missing Indexes on Foreign Keys
**Learning:** Prisma does not automatically generate indexes for relation fields (foreign keys) when using PostgreSQL. This can lead to significant database performance bottlenecks, such as sequential table scans and N+1 query problems, when querying related items.
**Action:** Always explicitly define indexes (e.g., `@@index([foreignKeyId])`) for relation fields in Prisma schemas backed by PostgreSQL to ensure optimal query performance.
