## 2025-06-28 - Missing PostgreSQL Foreign Key Indexes in Prisma
**Learning:** In PostgreSQL, Prisma does not automatically generate indexes for relation fields (foreign keys). This can cause significant performance bottlenecks via sequential table scans when querying related records, which might be surprising given some other ORMs or databases create these automatically.
**Action:** When adding foreign keys to the Prisma schema for PostgreSQL, always manually define the index using `@@index([fieldName])` to ensure performant relation lookups.
