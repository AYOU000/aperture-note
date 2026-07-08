## 2024-07-08 - Prisma and PostgreSQL Foreign Key Indexes
**Learning:** Prisma does not automatically generate database indexes for foreign key fields when using PostgreSQL. This can lead to significant performance bottlenecks from sequential table scans on relations (e.g., when querying for all Tasks belonging to a Project, or all Projects belonging to a User).
**Action:** Always explicitly define indexes using `@@index([fieldName])` on foreign key fields in `schema.prisma` when using Prisma with PostgreSQL.
