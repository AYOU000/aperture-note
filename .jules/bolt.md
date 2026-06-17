## 2024-06-17 - Prisma Foreign Key Indexing on PostgreSQL
**Learning:** Prisma does not automatically generate database indexes for relation fields (foreign keys) when using PostgreSQL. This can cause severe performance bottlenecks due to sequential table scans when querying related records (e.g., finding all tasks for a project).
**Action:** Always explicitly define indexes using `@@index([foreignKeyId])` in the Prisma schema for all relation fields to ensure optimal query performance.
