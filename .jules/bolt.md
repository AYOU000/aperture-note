## 2026-07-03 - Prisma missing foreign key indexes on PostgreSQL
**Learning:** Prisma on PostgreSQL does not automatically create database indexes for foreign keys defined in the schema. This can lead to sequential table scans and performance bottlenecks for simple relational queries.
**Action:** When adding foreign keys to the Prisma schema (`apps/server/prisma/schema.prisma`), explicitly define indexes (e.g., `@@index([userId])`) to prevent potential database performance bottlenecks.
