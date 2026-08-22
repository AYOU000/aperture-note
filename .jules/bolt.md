## 2024-08-23 - Prisma PostgreSQL Foreign Key Indexes
**Learning:** Prisma does not automatically generate database indexes for relation fields (foreign keys) when using PostgreSQL. This can cause severe performance bottlenecks due to sequential table scans when querying relations.
**Action:** Always explicitly add `@@index([foreignKeyId])` to models in the Prisma schema when adding relations.
