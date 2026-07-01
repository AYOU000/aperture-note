## 2024-05-17 - Missing Prisma Foreign Key Indexes on PostgreSQL
**Learning:** Prisma does not automatically generate indexes for relation fields on PostgreSQL, which can lead to significant database performance bottlenecks from sequential table scans on frequently queried foreign keys like `userId` or `projectId`.
**Action:** Always explicitly define indexes (e.g., `@@index([userId])`) when adding foreign keys to the Prisma schema (`schema.prisma`) for PostgreSQL databases to prevent sequential table scans.
