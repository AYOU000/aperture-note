## 2024-06-25 - Prisma PostgreSQL Indexing
**Learning:** Prisma does not automatically generate indexes for relation fields on PostgreSQL. Without explicit indexes, queries filtering by foreign keys (e.g., finding tasks by projectId) can cause sequential table scans, creating significant performance bottlenecks.
**Action:** Always explicitly define indexes (e.g., `@@index([foreignKey])`) on relation fields in `schema.prisma` when using PostgreSQL to ensure query performance.
