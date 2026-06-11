## 2024-05-18 - Missing Indexes on Foreign Keys in Prisma (Postgres)
**Learning:** Prisma does not automatically generate database indexes for foreign key relation fields on PostgreSQL. Without explicit `@@index` annotations, looking up related records (e.g., finding all tasks for a given project) will result in full sequential table scans, causing severe performance degradation as table sizes grow.
**Action:** Always explicitly define `@@index([foreignKey])` for any `@relation` fields mapped to a PostgreSQL database via Prisma.
