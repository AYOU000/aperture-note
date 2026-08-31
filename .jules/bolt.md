## 2026-08-31 - Adding Foreign Key Indexes in Prisma with PostgreSQL
**Learning:** Prisma does not automatically generate indexes for relation (foreign key) fields in PostgreSQL. This can cause severe performance bottlenecks, particularly sequential table scans during cascading deletes or related queries (e.g., retrieving projects for a user, or tasks for a project).
**Action:** Always explicitly define indexes (e.g., `@@index([userId])`) in `schema.prisma` for any foreign key fields in PostgreSQL to ensure optimal query performance.
