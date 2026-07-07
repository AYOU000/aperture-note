## 2024-05-17 - Add missing database indexes on foreign keys
**Learning:** Prisma does not automatically generate indexes for relation fields on PostgreSQL. When adding foreign keys to the Prisma schema, we must explicitly define indexes (e.g., `@@index([userId])`). Without these, querying related models causes sequential table scans, a significant backend performance bottleneck.
**Action:** Always explicitly define `@@index([foreignKeyId])` in `schema.prisma` when defining relations in PostgreSQL models to ensure efficient lookups and prevent slow queries.
