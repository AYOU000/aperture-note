## 2024-06-16 - Prisma on PostgreSQL Missing Foreign Key Indexes
**Learning:** Prisma does not automatically generate database indexes for relation fields (foreign keys) when using PostgreSQL. This can lead to severe performance bottlenecks due to sequential table scans when querying child records (e.g., fetching a user's projects or a project's tasks).
**Action:** Always explicitly define indexes (e.g., `@@index([userId])`) on foreign key fields in the Prisma schema to ensure efficient relation queries.
