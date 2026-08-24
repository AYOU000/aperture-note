## 2024-05-18 - Missing Foreign Key Indexes in PostgreSQL
**Learning:** Prisma does not automatically generate indexes for relation fields (foreign keys) on PostgreSQL. This can cause severe performance bottlenecks due to sequential table scans when querying relations, especially as tables grow.
**Action:** Always explicitly define indexes (e.g., `@@index([userId])`) on foreign key fields in `schema.prisma` when adding new relations or optimizing existing ones.
