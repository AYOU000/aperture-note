## 2024-03-21 - Prisma PostgreSQL Foreign Key Indexes
**Learning:** Prisma does not automatically generate database indexes for foreign key relation fields when using PostgreSQL. This can lead to significant performance bottlenecks from sequential table scans on frequently queried relations, such as looking up all tasks for a project or projects for a user.
**Action:** When defining new relations in `schema.prisma` for PostgreSQL, explicitly add `@@index([foreignKeyField])` to ensure efficient lookups and prevent potential N+1 query performance issues.
