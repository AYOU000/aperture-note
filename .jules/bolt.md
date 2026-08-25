## 2024-12-04 - Prisma PostgreSQL Missing Indexes on Foreign Keys
**Learning:** Prisma does not automatically generate database indexes for relation fields (foreign keys) when using PostgreSQL. This can cause severe performance bottlenecks during database lookups due to sequential table scans, especially as data scales.
**Action:** Always explicitly define block-level indexes (e.g., `@@index([foreignKeyId])`) for any relations added to a Prisma schema when the underlying database is PostgreSQL.
