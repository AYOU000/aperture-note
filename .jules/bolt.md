## 2024-06-09 - [PostgreSQL Foreign Key Indexes in Prisma]
**Learning:** Prisma does not automatically generate indexes for relation fields on PostgreSQL. Without explicitly defining indexes (e.g., `@@index([userId])`), relation queries can suffer from performance bottlenecks due to sequential table scans.
**Action:** Always explicitly define indexes for foreign key relation columns in `schema.prisma` when using PostgreSQL to ensure optimal query performance.
