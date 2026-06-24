## 2026-06-24 - [Missing indexes on foreign keys in Prisma/PostgreSQL]
**Learning:** Prisma does not automatically generate indexes for relation fields on PostgreSQL, preventing potential database performance bottlenecks from sequential table scans when querying relations.
**Action:** When adding foreign keys to the Prisma schema (`apps/server/prisma/schema.prisma`), explicitly define indexes (e.g., `@@index([userId])`).
