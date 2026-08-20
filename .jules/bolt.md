## 2024-08-20 - Prisma PostgreSQL Auto-Index Omission
**Learning:** Prisma does not automatically generate indexes for relation fields (foreign keys) when using PostgreSQL. This can cause severe performance bottlenecks (sequential table scans) on frequently queried relation fields.
**Action:** Always explicitly define indexes (e.g., `@@index([userId])`) for foreign keys in the `schema.prisma` file when adding relations in PostgreSQL-backed Prisma projects.
