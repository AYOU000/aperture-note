## 2024-06-25 - [Prisma Postgres Index Omissions]
**Learning:** Prisma does not automatically generate indexes for relation fields (foreign keys) when using PostgreSQL. This can cause severe performance bottlenecks by forcing sequential table scans on join/lookup queries as tables grow.
**Action:** Always explicitly define indexes (e.g., `@@index([foreignKeyId])`) on relation fields in `schema.prisma` when using PostgreSQL to ensure queries remain performant.
