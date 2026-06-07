## 2026-06-07 - Prisma PostgreSQL Indexing Quirk
**Learning:** Prisma does not automatically generate database indexes for relation (foreign key) fields on PostgreSQL. Without explicitly defining indexes like `@@index([foreignKeyId])`, querying related rows leads to sequential table scans, causing severe performance bottlenecks as tables grow.
**Action:** Always explicitly define `@@index([foreignKeyId])` blocks in Prisma schemas for any `@relation` fields referencing other models when using PostgreSQL.
