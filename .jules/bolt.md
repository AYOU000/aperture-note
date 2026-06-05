## 2026-06-05 - Prisma Foreign Key Indexes
**Learning:** Prisma on PostgreSQL does not automatically index foreign keys, leading to sequential scans on relational fields.
**Action:** When adding foreign keys to the Prisma schema, explicitly define indexes (e.g., `@@index([userId])`) to prevent potential database performance bottlenecks.
