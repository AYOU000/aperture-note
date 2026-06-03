## 2025-06-03 - [Prisma Foreign Key Indexing]
**Learning:** Prisma doesn't automatically index foreign keys on PostgreSQL, preventing potential database performance bottlenecks from sequential table scans.
**Action:** When adding foreign keys to the Prisma schema (`apps/server/prisma/schema.prisma`), explicitly define indexes (e.g., `@@index([userId])`) to prevent potential database performance bottlenecks from sequential table scans.
