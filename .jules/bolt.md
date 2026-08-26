## 2026-08-26 - Missing Foreign Key Indexes in Prisma on PostgreSQL
**Learning:** Prisma does not automatically generate database indexes for foreign key / relation fields when using PostgreSQL. This can cause severe performance bottlenecks on large tables, as joining or querying child records by their parent ID will result in sequential table scans (O(n)).
**Action:** Always manually define `@@index([foreignKeyField])` on relation fields in `schema.prisma` to maintain performance. When adding new relations, double check that the corresponding index has been created.
