## 2024-06-26 - Missing Foreign Key Indexes with Prisma on PostgreSQL
**Learning:** Prisma does not automatically generate database indexes for foreign key relation fields when using PostgreSQL. This can cause severe performance bottlenecks due to sequential table scans when executing relation queries (like fetching all tasks for a project, or all projects for a user).
**Action:** Always manually add explicit indexes (e.g., `@@index([userId])`) to all foreign key fields in `schema.prisma` to ensure optimized query performance.
