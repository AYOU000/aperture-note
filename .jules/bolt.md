## 2024-06-12 - Prisma PostgreSQL Missing Foreign Key Indexes
**Learning:** When adding foreign keys to the Prisma schema (`@relation`), Prisma does not automatically generate database indexes for those relation fields on PostgreSQL. This can cause potential database performance bottlenecks from sequential table scans when querying related records (e.g., `user.projects`, `project.tasks`).
**Action:** Always explicitly define indexes (e.g., `@@index([userId])`) in `schema.prisma` for fields used as foreign keys when working with PostgreSQL.
