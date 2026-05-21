## 2024-05-21 - [PostgreSQL Indexing]
**Learning:** Prisma does not automatically generate database indexes for foreign keys when using PostgreSQL. This causes implicit full table scans for lookup queries on relations, which can silently degrade performance over time.
**Action:** Always manually add `@@index([foreignKey])` in `schema.prisma` for relations that are actively queried or used for record lookup.
