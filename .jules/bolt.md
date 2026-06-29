## 2024-05-15 - Missing DB Indexes on Prisma Foreign Keys
**Learning:** Prisma does not automatically generate database indexes for relation fields (`@relation`) when using PostgreSQL. This can cause severe performance bottlenecks due to sequential table scans on large tables.
**Action:** Always explicitly add `@@index([foreignKeyId])` to models that have foreign key relations when using Prisma with PostgreSQL.
